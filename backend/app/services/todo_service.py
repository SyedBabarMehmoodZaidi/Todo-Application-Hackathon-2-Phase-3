from sqlmodel import Session, select
from app.models.todo import Todo, TodoCreate, TodoUpdate
from app.models.user import User
from typing import List, Optional
import uuid
from fastapi import HTTPException, status

class TodoService:
    def __init__(self, session: Session):
        self.session = session

    def create_todo(self, todo: TodoCreate, user_id: uuid.UUID) -> Todo:
        """
        Creates a new todo for the specified user.
        Validates that the user exists and assigns the todo to the user.
        """
        # Verify user exists
        user = self.session.get(User, user_id)
        if not user:
            raise HTTPException(
                status_code=status.HTTP_404_NOT_FOUND,
                detail="User not found"
            )

        # Create the todo with the user_id
        db_todo = Todo.from_orm(todo)
        db_todo.user_id = user_id
        self.session.add(db_todo)
        self.session.commit()
        self.session.refresh(db_todo)
        return db_todo

    def get_todo_by_id(self, todo_id: uuid.UUID, user_id: uuid.UUID) -> Todo:
        """
        Retrieves a specific todo by ID for the specified user.
        Ensures user can only access their own todos.
        """
        todo = self.session.get(Todo, todo_id)
        if not todo:
            raise HTTPException(
                status_code=status.HTTP_404_NOT_FOUND,
                detail="Todo not found"
            )

        # Verify that the todo belongs to the user
        if todo.user_id != user_id:
            raise HTTPException(
                status_code=status.HTTP_403_FORBIDDEN,
                detail="Access denied: You can only access your own todos"
            )

        return todo

    def get_todos_by_user(self, user_id: uuid.UUID, offset: int = 0, limit: int = 100) -> List[Todo]:
        """
        Retrieves all todos for the specified user.
        Implements user data isolation.
        """
        statement = select(Todo).where(Todo.user_id == user_id).offset(offset).limit(limit)
        todos = self.session.exec(statement).all()
        return todos

    def update_todo(self, todo_id: uuid.UUID, todo_update: TodoUpdate, user_id: uuid.UUID) -> Todo:
        """
        Updates a specific todo for the specified user.
        Validates user ownership before allowing update.
        """
        todo = self.get_todo_by_id(todo_id, user_id)  # This checks ownership

        # Update only provided fields
        update_data = todo_update.dict(exclude_unset=True)
        for field, value in update_data.items():
            setattr(todo, field, value)

        # Update the timestamp
        from datetime import datetime
        todo.updated_at = datetime.utcnow()

        self.session.add(todo)
        self.session.commit()
        self.session.refresh(todo)
        return todo

    def delete_todo(self, todo_id: uuid.UUID, user_id: uuid.UUID) -> bool:
        """
        Deletes a specific todo for the specified user.
        Validates user ownership before allowing deletion.
        """
        todo = self.get_todo_by_id(todo_id, user_id)  # This checks ownership

        self.session.delete(todo)
        self.session.commit()
        return True