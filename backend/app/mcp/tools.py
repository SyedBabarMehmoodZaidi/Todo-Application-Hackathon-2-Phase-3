"""
MCP tools for todo operations
"""
from typing import Dict, Any
from app.mcp import MCPServer
import uuid


class TodoMCPTasks:
    """
    MCP tools specifically for todo operations (create, read, update, delete)
    """

    def __init__(self, mcp_server: MCPServer):
        self.mcp_server = mcp_server

    def create_todo_task(self, title: str, description: str = None, user_id: str = None) -> Dict[str, Any]:
        """
        MCP tool to create a new todo item
        """
        if not user_id:
            return {"error": "User ID is required to create a todo"}

        user_uuid = uuid.UUID(user_id)
        arguments = {"title": title}
        if description:
            arguments["description"] = description

        return self.mcp_server.execute_tool("create_todo", arguments, user_uuid)

    def get_todos_task(self, user_id: str = None) -> Dict[str, Any]:
        """
        MCP tool to retrieve all todos for a user
        """
        if not user_id:
            return {"error": "User ID is required to get todos"}

        user_uuid = uuid.UUID(user_id)
        arguments = {}

        return self.mcp_server.execute_tool("get_todos", arguments, user_uuid)

    def update_todo_task(self, todo_id: str, user_id: str = None, title: str = None,
                         description: str = None, status: str = None) -> Dict[str, Any]:
        """
        MCP tool to update an existing todo item
        """
        if not user_id or not todo_id:
            return {"error": "Both User ID and Todo ID are required to update a todo"}

        user_uuid = uuid.UUID(user_id)
        arguments = {"todo_id": todo_id}
        if title:
            arguments["title"] = title
        if description:
            arguments["description"] = description
        if status:
            arguments["status"] = status

        return self.mcp_server.execute_tool("update_todo", arguments, user_uuid)

    def delete_todo_task(self, todo_id: str, user_id: str = None) -> Dict[str, Any]:
        """
        MCP tool to delete a todo item
        """
        if not user_id or not todo_id:
            return {"error": "Both User ID and Todo ID are required to delete a todo"}

        user_uuid = uuid.UUID(user_id)
        arguments = {"todo_id": todo_id}

        return self.mcp_server.execute_tool("delete_todo", arguments, user_uuid)