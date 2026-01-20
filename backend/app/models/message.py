from sqlmodel import SQLModel, Field, Relationship
from typing import Optional, TYPE_CHECKING
import uuid
from datetime import datetime
import enum

if TYPE_CHECKING:
    from app.models.conversation import Conversation

class MessageType(str, enum.Enum):
    USER = "user"
    AI = "ai"

class MessageBase(SQLModel):
    content: str
    message_type: MessageType
    conversation_id: uuid.UUID = Field(foreign_key="conversation.id")

class Message(MessageBase, table=True):
    id: Optional[uuid.UUID] = Field(default_factory=uuid.uuid4, primary_key=True)
    timestamp: datetime = Field(default_factory=datetime.utcnow)

    # Relationship to Conversation
    conversation: "Conversation" = Relationship(back_populates="messages")

class MessageCreate(MessageBase):
    pass

class MessageUpdate(SQLModel):
    content: Optional[str] = None

class MessageRead(MessageBase):
    id: uuid.UUID
    timestamp: datetime