from fastapi import APIRouter, Depends, HTTPException, status
from sqlmodel import Session
from app.database import get_session
from app.auth import get_current_user
import importlib.util
import os
# Import the local agents module directly
agents_path = os.path.join(os.path.dirname(__file__), '..', '..', 'agents', 'todo_agent.py')
spec = importlib.util.spec_from_file_location("todo_agent", agents_path)
todo_agent_module = importlib.util.module_from_spec(spec)
spec.loader.exec_module(todo_agent_module)
TodoAgent = todo_agent_module.TodoAgent
from app.services.conversation_service import ConversationService
from app.models.message import MessageCreate, MessageType
import uuid
from typing import Optional

router = APIRouter()


@router.post("/chat")
def process_ai_request(
    *,
    user_input: str,
    conversation_id: Optional[str] = None,
    session: Session = Depends(get_session),
    current_user: dict = Depends(get_current_user)
):
    """
    Process a natural language request from the user through the AI agent.
    The AI agent will interpret the request and perform appropriate todo operations.
    """
    # Extract user ID from the current user payload
    user_id = uuid.UUID(current_user.get("sub"))

    # Get the OpenAI API key from environment
    api_key = os.getenv("OPENAI_API_KEY")
    if not api_key:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail="OpenAI API key not configured"
        )

    # Create an instance of the TodoAgent
    agent = TodoAgent(api_key=api_key)

    try:
        # Determine the conversation ID
        conv_id: Optional[uuid.UUID] = None
        if conversation_id:
            conv_id = uuid.UUID(conversation_id)

        # Process the user's natural language request
        response = agent.process_request(user_input, user_id, conv_id)

        # Store the user message and AI response in the conversation
        conversation_service = ConversationService(session)

        # If no conversation ID was provided, create a new conversation
        if not conv_id:
            from app.models.conversation import ConversationCreate
            new_conv = ConversationCreate(title=f"AI Chat - {user_input[:30]}...", user_id=user_id)
            created_conv = conversation_service.create_conversation(new_conv)
            conv_id = created_conv.id

        # Create and save the user message
        user_message = MessageCreate(
            content=user_input,
            message_type=MessageType.USER,
            conversation_id=conv_id
        )
        conversation_service.create_message(user_message)

        # Create and save the AI response message
        ai_message = MessageCreate(
            content=response,
            message_type=MessageType.AI,
            conversation_id=conv_id
        )
        conversation_service.create_message(ai_message)

        return {
            "response": response,
            "conversation_id": str(conv_id)
        }
    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"Error processing AI request: {str(e)}"
        )