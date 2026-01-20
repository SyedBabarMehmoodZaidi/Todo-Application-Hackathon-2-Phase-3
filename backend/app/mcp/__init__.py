"""
Model Context Protocol server for AI agent communication
"""
from typing import Dict, Any, List
import json
from app.services.todo_service import TodoService
from sqlmodel import Session
from app.database import get_session
from app.models.todo import TodoCreate, TodoUpdate
import uuid


class MCPServer:
    """
    Model Context Protocol server implementation for AI agent communication
    """
    def __init__(self):
        # Define the available tools for the AI agent
        self.tools = {
            "create_todo": {
                "description": "Create a new todo item",
                "parameters": {
                    "type": "object",
                    "properties": {
                        "title": {"type": "string", "description": "Title of the todo"},
                        "description": {"type": "string", "description": "Description of the todo"}
                    },
                    "required": ["title"]
                }
            },
            "get_todos": {
                "description": "Get all todos for the current user",
                "parameters": {
                    "type": "object",
                    "properties": {}
                }
            },
            "update_todo": {
                "description": "Update an existing todo item",
                "parameters": {
                    "type": "object",
                    "properties": {
                        "todo_id": {"type": "string", "description": "ID of the todo to update"},
                        "title": {"type": "string", "description": "New title"},
                        "description": {"type": "string", "description": "New description"},
                        "status": {"type": "string", "description": "New status (pending, in_progress, completed)"}
                    },
                    "required": ["todo_id"]
                }
            },
            "delete_todo": {
                "description": "Delete a todo item",
                "parameters": {
                    "type": "object",
                    "properties": {
                        "todo_id": {"type": "string", "description": "ID of the todo to delete"}
                    },
                    "required": ["todo_id"]
                }
            }
        }

    def execute_tool(self, tool_name: str, arguments: Dict[str, Any], user_id: uuid.UUID) -> Dict[str, Any]:
        """
        Execute the specified tool with the given arguments for the user
        """
        # Create a session for database operations
        session_gen = get_session()
        session: Session = next(session_gen)

        try:
            # Create a service instance with the session
            service = TodoService(session)

            if tool_name == "create_todo":
                # Validate required arguments
                if "title" not in arguments:
                    return {"error": "Missing required argument: title"}

                # Create a TodoCreate object from the arguments
                todo_create = TodoCreate(
                    title=arguments["title"],
                    description=arguments.get("description"),
                    user_id=user_id
                )

                created_todo = service.create_todo(todo_create, user_id)
                return {
                    "success": True,
                    "result": {
                        "id": str(created_todo.id),
                        "title": created_todo.title,
                        "description": created_todo.description,
                        "status": created_todo.status.value,
                        "created_at": created_todo.created_at.isoformat()
                    }
                }

            elif tool_name == "get_todos":
                todos = service.get_todos_by_user(user_id)
                return {
                    "success": True,
                    "result": [
                        {
                            "id": str(todo.id),
                            "title": todo.title,
                            "description": todo.description,
                            "status": todo.status.value,
                            "created_at": todo.created_at.isoformat(),
                            "updated_at": todo.updated_at.isoformat()
                        }
                        for todo in todos
                    ]
                }

            elif tool_name == "update_todo":
                if "todo_id" not in arguments:
                    return {"error": "Missing required argument: todo_id"}

                todo_id = uuid.UUID(arguments["todo_id"])

                # Prepare update data
                update_data = {k: v for k, v in arguments.items() if k != "todo_id"}
                todo_update = TodoUpdate(**update_data)

                updated_todo = service.update_todo(todo_id, todo_update, user_id)
                return {
                    "success": True,
                    "result": {
                        "id": str(updated_todo.id),
                        "title": updated_todo.title,
                        "description": updated_todo.description,
                        "status": updated_todo.status.value,
                        "updated_at": updated_todo.updated_at.isoformat()
                    }
                }

            elif tool_name == "delete_todo":
                if "todo_id" not in arguments:
                    return {"error": "Missing required argument: todo_id"}

                todo_id = uuid.UUID(arguments["todo_id"])
                success = service.delete_todo(todo_id, user_id)

                if success:
                    return {
                        "success": True,
                        "result": {"message": f"Successfully deleted todo with ID: {todo_id}"}
                    }
                else:
                    return {
                        "success": False,
                        "error": f"Failed to delete todo with ID: {todo_id}"
                    }

            else:
                return {"error": f"Unknown tool: {tool_name}"}

        except Exception as e:
            return {"error": f"Error executing tool {tool_name}: {str(e)}"}

        finally:
            # Close the session
            session.close()

    def get_available_tools(self) -> Dict[str, Any]:
        """
        Return the available tools that can be used by AI agents
        """
        return self.tools