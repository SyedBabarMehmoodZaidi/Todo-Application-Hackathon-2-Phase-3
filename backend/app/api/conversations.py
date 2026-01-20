from fastapi import APIRouter, Depends, HTTPException, status, Query
from sqlmodel import Session
from app.database import get_session
from app.auth import get_current_user
from app.services.conversation_service import ConversationService
from app.models.conversation import Conversation, ConversationCreate, ConversationUpdate, ConversationRead
from app.models.message import Message, MessageCreate, MessageUpdate, MessageRead, MessageType
from typing import List
import uuid

router = APIRouter()


@router.post("/", response_model=ConversationRead)
def create_conversation(
    *,
    session: Session = Depends(get_session),
    current_user: dict = Depends(get_current_user),
    conversation: ConversationCreate
):
    """
    Create a new conversation for the current user.
    """
    # Extract user ID from the current user payload
    user_id = uuid.UUID(current_user.get("sub"))

    # Ensure the conversation is assigned to the current user
    conversation.user_id = user_id

    service = ConversationService(session)
    return service.create_conversation(conversation)


@router.get("/{conversation_id}", response_model=ConversationRead)
def get_conversation(
    *,
    conversation_id: uuid.UUID,
    session: Session = Depends(get_session),
    current_user: dict = Depends(get_current_user)
):
    """
    Retrieve a specific conversation by ID.
    Users can only access their own conversations.
    """
    # Extract user ID from the current user payload
    user_id = uuid.UUID(current_user.get("sub"))

    service = ConversationService(session)
    return service.get_conversation_by_id(conversation_id, user_id)


@router.get("/", response_model=List[ConversationRead])
def get_conversations(
    *,
    session: Session = Depends(get_session),
    current_user: dict = Depends(get_current_user),
    offset: int = Query(0, ge=0),
    limit: int = Query(100, le=100)
):
    """
    Retrieve all conversations for the current user.
    Implements user data isolation.
    """
    # Extract user ID from the current user payload
    user_id = uuid.UUID(current_user.get("sub"))

    service = ConversationService(session)
    return service.get_conversations_by_user(user_id, offset, limit)


@router.put("/{conversation_id}", response_model=ConversationRead)
def update_conversation(
    *,
    conversation_id: uuid.UUID,
    session: Session = Depends(get_session),
    current_user: dict = Depends(get_current_user),
    conversation_update: ConversationUpdate
):
    """
    Update a specific conversation.
    Users can only update their own conversations.
    """
    # Extract user ID from the current user payload
    user_id = uuid.UUID(current_user.get("sub"))

    service = ConversationService(session)
    return service.update_conversation(conversation_id, conversation_update, user_id)


@router.delete("/{conversation_id}")
def delete_conversation(
    *,
    conversation_id: uuid.UUID,
    session: Session = Depends(get_session),
    current_user: dict = Depends(get_current_user)
):
    """
    Delete a specific conversation.
    Users can only delete their own conversations.
    """
    # Extract user ID from the current user payload
    user_id = uuid.UUID(current_user.get("sub"))

    service = ConversationService(session)
    success = service.delete_conversation(conversation_id, user_id)

    if success:
        return {"message": "Conversation deleted successfully"}
    else:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Conversation not found"
        )


@router.get("/{conversation_id}/messages", response_model=List[MessageRead])
def get_messages(
    *,
    conversation_id: uuid.UUID,
    session: Session = Depends(get_session),
    current_user: dict = Depends(get_current_user),
    offset: int = Query(0, ge=0),
    limit: int = Query(100, le=100)
):
    """
    Retrieve all messages for a specific conversation.
    Users can only access messages in their own conversations.
    """
    # Extract user ID from the current user payload
    user_id = uuid.UUID(current_user.get("sub"))

    service = ConversationService(session)
    return service.get_messages_by_conversation(conversation_id, user_id, offset, limit)


@router.post("/{conversation_id}/messages", response_model=MessageRead)
def create_message(
    *,
    conversation_id: uuid.UUID,
    session: Session = Depends(get_session),
    current_user: dict = Depends(get_current_user),
    message: MessageCreate
):
    """
    Create a new message in a specific conversation.
    Users can only create messages in their own conversations.
    """
    # Extract user ID from the current user payload
    user_id = uuid.UUID(current_user.get("sub"))

    # Verify that the conversation belongs to the user
    service = ConversationService(session)
    service.get_conversation_by_id(conversation_id, user_id)

    # Set the conversation ID to ensure it matches the path parameter
    message.conversation_id = conversation_id

    return service.create_message(message)