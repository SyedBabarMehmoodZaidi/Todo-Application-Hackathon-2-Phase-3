# API Contracts: Todo Application UI Mock APIs

**Feature**: 001-todo-ui-tailwind
**Created**: 2026-01-17

## Purpose

These mock API contracts represent the planned backend API endpoints that will eventually power the Todo application. For the UI-first implementation, these are mocked to allow for development of the frontend without backend dependencies.

## API Endpoints

### 1. Get Todos
- **Endpoint**: `GET /api/todos`
- **Description**: Retrieve all todos for the current user
- **Response**:
```json
{
  "todos": [
    {
      "id": "uuid-string",
      "text": "Todo text",
      "completed": false,
      "createdAt": "ISO date string",
      "updatedAt": "ISO date string"
    }
  ]
}
```

### 2. Create Todo
- **Endpoint**: `POST /api/todos`
- **Request Body**:
```json
{
  "text": "Todo text"
}
```
- **Response**:
```json
{
  "id": "uuid-string",
  "text": "Todo text",
  "completed": false,
  "createdAt": "ISO date string",
  "updatedAt": "ISO date string"
}
```

### 3. Update Todo
- **Endpoint**: `PUT /api/todos/{id}`
- **Request Body**:
```json
{
  "text": "Updated text",
  "completed": true
}
```
- **Response**:
```json
{
  "id": "uuid-string",
  "text": "Updated text",
  "completed": true,
  "createdAt": "ISO date string",
  "updatedAt": "ISO date string"
}
```

### 4. Delete Todo
- **Endpoint**: `DELETE /api/todos/{id}`
- **Response**: 204 No Content

### 5. Toggle Todo Completion
- **Endpoint**: `PATCH /api/todos/{id}/toggle`
- **Response**:
```json
{
  "id": "uuid-string",
  "completed": true
}
```

## Authentication

For the UI-first implementation, authentication is mocked. In the full implementation, these endpoints would require a valid JWT token in the Authorization header:

```
Authorization: Bearer <jwt-token>
```

## Error Responses

Standard error response format:

```json
{
  "error": {
    "code": "ERROR_CODE",
    "message": "Human-readable error message"
  }
}
```

## Status Codes

- 200: Success
- 201: Created
- 204: No Content
- 400: Bad Request
- 401: Unauthorized
- 404: Not Found
- 500: Internal Server Error