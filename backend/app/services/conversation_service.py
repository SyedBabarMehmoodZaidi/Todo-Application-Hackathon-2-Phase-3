from sqlmodel import Session, select
from app.models.conversation import Conversation, ConversationCreate, ConversationUpdate, ConversationRead
from app.models.message import Message, MessageCreate, MessageUpdate, MessageRead, MessageType
from app.models.user import User
from typing import List, Optional
import uuid
from datetime import datetime
from fastapi import HTTPException, status

class ConversationService:
    def __init__(self, session: Session):
        self.session = session

    def create_conversation(self, conversation: ConversationCreate) -> Conversation:
        """
        Creates a new conversation for the specified user.
        """
        # Verify user exists
        user = self.session.get(User, conversation.user_id)
        if not user:
            raise HTTPException(
                status_code=status.HTTP_404_NOT_FOUND,
                detail="User not found"
            )

        # Create the conversation
        db_conversation = Conversation.from_orm(conversation)
        self.session.add(db_conversation)
        self.session.commit()
        self.session.refresh(db_conversation)
        return db_conversation

    def get_conversation_by_id(self, conversation_id: uuid.UUID, user_id: uuid.UUID) -> Conversation:
        """
        Retrieves a specific conversation by ID for the specified user.
        Ensures user can only access their own conversations.
        """
        conversation = self.session.get(Conversation, conversation_id)
        if not conversation:
            raise HTTPException(
                status_code=status.HTTP_404_NOT_FOUND,
                detail="Conversation not found"
            )

        # Verify that the conversation belongs to the user
        if conversation.user_id != user_id:
            raise HTTPException(
                status_code=status.HTTP_403_FORBIDDEN,
                detail="Access denied: You can only access your own conversations"
            )

        return conversation

    def get_conversations_by_user(self, user_id: uuid.UUID, offset: int = 0, limit: int = 100) -> List[Conversation]:
        """
        Retrieves all conversations for the specified user.
        Implements user data isolation.
        """
        statement = select(Conversation).where(Conversation.user_id == user_id).offset(offset).limit(limit)
        conversations = self.session.exec(statement).all()
        return conversations

    def update_conversation(self, conversation_id: uuid.UUID, conversation_update: ConversationUpdate, user_id: uuid.UUID) -> Conversation:
        """
        Updates a specific conversation for the specified user.
        Validates user ownership before allowing update.
        """
        conversation = self.get_conversation_by_id(conversation_id, user_id)  # This checks ownership

        # Update only provided fields
        update_data = conversation_update.dict(exclude_unset=True)
        for field, value in update_data.items():
            setattr(conversation, field, value)

        # Update the timestamp
        conversation.updated_at = datetime.utcnow()

        self.session.add(conversation)
        self.session.commit()
        self.session.refresh(conversation)
        return conversation

    def delete_conversation(self, conversation_id: uuid.UUID, user_id: uuid.UUID) -> bool:
        """
        Deletes a specific conversation for the specified user.
        Validates user ownership before allowing deletion.
        """
        conversation = self.get_conversation_by_id(conversation_id, user_id)  # This checks ownership

        self.session.delete(conversation)
        self.session.commit()
        return True

    def create_message(self, message: MessageCreate) -> Message:
        """
        Creates a new message in the specified conversation.
        """
        # Verify conversation exists
        conversation = self.session.get(Conversation, message.conversation_id)
        if not conversation:
            raise HTTPException(
                status_code=status.HTTP_404_NOT_FOUND,
                detail="Conversation not found"
            )

        # Create the message
        db_message = Message.from_orm(message)
        self.session.add(db_message)
        self.session.commit()
        self.session.refresh(db_message)
        return db_message

    def get_messages_by_conversation(self, conversation_id: uuid.UUID, user_id: uuid.UUID, offset: int = 0, limit: int = 100) -> List[Message]:
        """
        Retrieves all messages for a specific conversation belonging to the user.
        """
        # First verify the conversation belongs to the user
        conversation = self.get_conversation_by_id(conversation_id, user_id)

        # Then get messages for that conversation
        statement = select(Message).where(Message.conversation_id == conversation_id).offset(offset).limit(limit)
        messages = self.session.exec(statement).all()
        return messages