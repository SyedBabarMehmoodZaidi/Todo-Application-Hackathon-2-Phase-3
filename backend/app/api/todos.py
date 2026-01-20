from fastapi import APIRouter, Depends, HTTPException, status, Query
from sqlmodel import Session
from app.database import get_session
from app.auth import get_current_user
from app.services.todo_service import TodoService
from app.models.todo import Todo, TodoCreate, TodoUpdate, TodoRead
from typing import List
import uuid

router = APIRouter()

@router.post("/", response_model=TodoRead)
def create_todo(
    *,
    session: Session = Depends(get_session),
    current_user: dict = Depends(get_current_user),
    todo: TodoCreate
):
    """
    Create a new todo for the current user.
    """
    # Extract user ID from the current user payload
    user_id = uuid.UUID(current_user.get("sub"))

    service = TodoService(session)
    return service.create_todo(todo, user_id)


@router.get("/{todo_id}", response_model=TodoRead)
def get_todo(
    *,
    todo_id: uuid.UUID,
    session: Session = Depends(get_session),
    current_user: dict = Depends(get_current_user)
):
    """
    Retrieve a specific todo by ID.
    Users can only access their own todos.
    """
    # Extract user ID from the current user payload
    user_id = uuid.UUID(current_user.get("sub"))

    service = TodoService(session)
    return service.get_todo_by_id(todo_id, user_id)


@router.get("/", response_model=List[TodoRead])
def get_todos(
    *,
    session: Session = Depends(get_session),
    current_user: dict = Depends(get_current_user),
    offset: int = Query(0, ge=0),
    limit: int = Query(100, le=100)
):
    """
    Retrieve all todos for the current user.
    Implements user data isolation.
    """
    # Extract user ID from the current user payload
    user_id = uuid.UUID(current_user.get("sub"))

    service = TodoService(session)
    return service.get_todos_by_user(user_id, offset, limit)


@router.put("/{todo_id}", response_model=TodoRead)
def update_todo(
    *,
    todo_id: uuid.UUID,
    session: Session = Depends(get_session),
    current_user: dict = Depends(get_current_user),
    todo_update: TodoUpdate
):
    """
    Update a specific todo.
    Users can only update their own todos.
    """
    # Extract user ID from the current user payload
    user_id = uuid.UUID(current_user.get("sub"))

    service = TodoService(session)
    return service.update_todo(todo_id, todo_update, user_id)


@router.delete("/{todo_id}")
def delete_todo(
    *,
    todo_id: uuid.UUID,
    session: Session = Depends(get_session),
    current_user: dict = Depends(get_current_user)
):
    """
    Delete a specific todo.
    Users can only delete their own todos.
    """
    # Extract user ID from the current user payload
    user_id = uuid.UUID(current_user.get("sub"))

    service = TodoService(session)
    success = service.delete_todo(todo_id, user_id)

    if success:
        return {"message": "Todo deleted successfully"}
    else:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Todo not found"
        )