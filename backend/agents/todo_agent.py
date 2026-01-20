from openai import OpenAI
from app.services.todo_service import TodoService
from app.services.conversation_service import ConversationService
from sqlmodel import Session
from app.database import get_session
from app.models.todo import TodoCreate, TodoUpdate
from app.models.conversation import ConversationCreate
from app.models.message import MessageCreate, MessageType
import json
from typing import Dict, Any
import uuid

class TodoAgent:
    def __init__(self, api_key: str):
        self.client = OpenAI(api_key=api_key)
        self.tools = [
            {
                "type": "function",
                "function": {
                    "name": "create_todo",
                    "description": "Creates a new todo item",
                    "parameters": {
                        "type": "object",
                        "properties": {
                            "title": {
                                "type": "string",
                                "description": "The title of the todo item"
                            },
                            "description": {
                                "type": "string",
                                "description": "The description of the todo item"
                            }
                        },
                        "required": ["title"]
                    }
                }
            },
            {
                "type": "function",
                "function": {
                    "name": "get_todos",
                    "description": "Retrieves all todo items for the current user",
                    "parameters": {
                        "type": "object",
                        "properties": {}
                    }
                }
            },
            {
                "type": "function",
                "function": {
                    "name": "update_todo",
                    "description": "Updates an existing todo item",
                    "parameters": {
                        "type": "object",
                        "properties": {
                            "todo_id": {
                                "type": "string",
                                "description": "The ID of the todo item to update"
                            },
                            "title": {
                                "type": "string",
                                "description": "The new title of the todo item (optional)"
                            },
                            "description": {
                                "type": "string",
                                "description": "The new description of the todo item (optional)"
                            },
                            "status": {
                                "type": "string",
                                "description": "The new status of the todo item (pending, in_progress, completed) (optional)"
                            }
                        },
                        "required": ["todo_id"]
                    }
                }
            },
            {
                "type": "function",
                "function": {
                    "name": "delete_todo",
                    "description": "Deletes a todo item",
                    "parameters": {
                        "type": "object",
                        "properties": {
                            "todo_id": {
                                "type": "string",
                                "description": "The ID of the todo item to delete"
                            }
                        },
                        "required": ["todo_id"]
                    }
                }
            }
        ]

    def process_request(self, user_input: str, user_id: uuid.UUID, conversation_id: uuid.UUID = None) -> str:
        """
        Processes a natural language request from the user and performs the appropriate todo operation.
        Includes conversation history for context.
        """
        # Create a session for database operations
        session_gen = get_session()
        session: Session = next(session_gen)

        try:
            # Create service instances with the session
            todo_service = TodoService(session)
            conversation_service = ConversationService(session)

            # Get conversation history if conversation_id is provided
            messages_for_context = []

            if conversation_id:
                # Get recent messages for context
                try:
                    messages = conversation_service.get_messages_by_conversation(conversation_id, user_id, limit=10)

                    # Add conversation history to context
                    for msg in reversed(messages):  # Most recent first
                        role = "user" if msg.message_type == MessageType.USER else "assistant"
                        messages_for_context.append({
                            "role": role,
                            "content": msg.content
                        })
                except:
                    # If there's an issue getting conversation history, continue without it
                    pass

            # Prepare the system message and user input with conversation history
            system_message = {
                "role": "system",
                "content": "You are a helpful todo management assistant. Use the provided functions to manage the user's todo list. Always ensure you respect user data isolation and only perform operations on the user's own todos."
            }

            # Add conversation history to messages (with system message first, then conversation history, then user input)
            all_messages = [system_message] + list(reversed(messages_for_context)) + [{"role": "user", "content": user_input}]

            # Call the OpenAI API with the prepared messages and available tools
            response = self.client.chat.completions.create(
                model="gpt-3.5-turbo",
                messages=all_messages,
                tools=self.tools,
                tool_choice="auto"
            )

            # Process the response
            response_message = response.choices[0].message

            # If the model wants to call a tool
            if response_message.tool_calls:
                for tool_call in response_message.tool_calls:
                    function_name = tool_call.function.name
                    function_args = json.loads(tool_call.function.arguments)

                    # Perform the appropriate action based on the function name
                    if function_name == "create_todo":
                        todo_create = TodoCreate(**function_args)
                        created_todo = todo_service.create_todo(todo_create, user_id)
                        return f"Created todo: {created_todo.title}"

                    elif function_name == "get_todos":
                        todos = todo_service.get_todos_by_user(user_id)
                        if not todos:
                            return "You don't have any todos."

                        todo_list = "\n".join([f"- {todo.title} ({todo.status})" for todo in todos])
                        return f"Your todos:\n{todo_list}"

                    elif function_name == "update_todo":
                        todo_id = uuid.UUID(function_args["todo_id"])

                        # Prepare update data
                        update_data = {k: v for k, v in function_args.items() if k != "todo_id"}
                        todo_update = TodoUpdate(**update_data)

                        updated_todo = todo_service.update_todo(todo_id, todo_update, user_id)
                        return f"Updated todo: {updated_todo.title}"

                    elif function_name == "delete_todo":
                        todo_id = uuid.UUID(function_args["todo_id"])
                        todo_service.delete_todo(todo_id, user_id)
                        return f"Deleted todo with ID: {todo_id}"

            # If no tool was called, return the assistant's response
            return response_message.content or "I processed your request."

        finally:
            # Close the session
            session.close()