# Task API Contract for Frontend Integration

## Overview
This contract defines the API endpoints that the frontend will consume to interact with the backend for task management. All endpoints follow the pattern `/api/{user_id}/tasks` and require JWT authentication.

## Authentication
All endpoints (except login/signup) require JWT token authentication using the Authorization header:
```
Authorization: Bearer <jwt_token>
```

## Base URL
The frontend will connect to the backend using a configurable base URL that defaults to the deployed backend location.

## Endpoints

### GET /api/{user_id}/tasks
Retrieve all tasks for the specified user

**Request:**
- Method: GET
- Headers:
  - Authorization: Bearer `<token>`
  - Content-Type: application/json
- Parameters:
  - `status` (optional): Filter by task status ['todo', 'in-progress', 'done']
  - `priority` (optional): Filter by priority ['low', 'medium', 'high', 'urgent']
  - `tag` (optional): Filter by specific tag
  - `search` (optional): Text search in title/description
  - `sort` (optional): Sort field ['created_at', 'updated_at', 'due_date', 'priority']
  - `order` (optional): Sort order ['asc', 'desc'], default 'desc'
  - `page` (optional): Page number, default 1
  - `limit` (optional): Items per page, default 10

**Response:**
- Success: 200 OK
  ```json
  {
    "success": true,
    "data": [
      {
        "id": "string",
        "title": "string",
        "description": "string",
        "status": "todo | in-progress | done",
        "priority": "low | medium | high | urgent",
        "tags": ["string"],
        "dueDate": "ISO 8601 datetime string",
        "createdAt": "ISO 8601 datetime string",
        "updatedAt": "ISO 8601 datetime string",
        "userId": "string",
        "isCompleted": boolean
      }
    ],
    "pagination": {
      "page": 1,
      "pageSize": 10,
      "total": 100,
      "totalPages": 10
    },
    "message": "Tasks retrieved successfully"
  }
  ```
- Error: 401 Unauthorized (invalid token)
- Error: 403 Forbidden (user trying to access other user's tasks)
- Error: 404 Not Found (user_id does not exist)

### POST /api/{user_id}/tasks
Create a new task for the specified user

**Request:**
- Method: POST
- Headers:
  - Authorization: Bearer `<token>`
  - Content-Type: application/json
- Body:
  ```json
  {
    "title": "string (required)",
    "description": "string (optional)",
    "status": "todo | in-progress | done (default: todo)",
    "priority": "low | medium | high | urgent (default: medium)",
    "tags": ["string (max 5 tags)"],
    "dueDate": "ISO 8601 datetime string (optional)"
  }
  ```

**Response:**
- Success: 201 Created
  ```json
  {
    "success": true,
    "data": {
      "id": "string",
      "title": "string",
      "description": "string",
      "status": "todo | in-progress | done",
      "priority": "low | medium | high | urgent",
      "tags": ["string"],
      "dueDate": "ISO 8601 datetime string",
      "createdAt": "ISO 8601 datetime string",
      "updatedAt": "ISO 8601 datetime string",
      "userId": "string",
      "isCompleted": boolean
    },
    "message": "Task created successfully"
  }
  ```
- Error: 400 Bad Request (validation errors)
- Error: 401 Unauthorized (invalid token)
- Error: 403 Forbidden (user trying to access other user's tasks)

### GET /api/{user_id}/tasks/{task_id}
Retrieve a specific task

**Request:**
- Method: GET
- Headers:
  - Authorization: Bearer `<token>`
  - Content-Type: application/json

**Response:**
- Success: 200 OK
  ```json
  {
    "success": true,
    "data": {
      "id": "string",
      "title": "string",
      "description": "string",
      "status": "todo | in-progress | done",
      "priority": "low | medium | high | urgent",
      "tags": ["string"],
      "dueDate": "ISO 8601 datetime string",
      "createdAt": "ISO 8601 datetime string",
      "updatedAt": "ISO 8601 datetime string",
      "userId": "string",
      "isCompleted": boolean
    },
    "message": "Task retrieved successfully"
  }
  ```
- Error: 401 Unauthorized (invalid token)
- Error: 403 Forbidden (user trying to access other user's tasks)
- Error: 404 Not Found (task or user doesn't exist)

### PUT /api/{user_id}/tasks/{task_id}
Update an existing task

**Request:**
- Method: PUT
- Headers:
  - Authorization: Bearer `<token>`
  - Content-Type: application/json
- Body: (all fields optional, only provided fields will be updated)
  ```json
  {
    "title": "string",
    "description": "string",
    "status": "todo | in-progress | done",
    "priority": "low | medium | high | urgent",
    "tags": ["string"],
    "dueDate": "ISO 8601 datetime string",
    "isCompleted": boolean
  }
  ```

**Response:**
- Success: 200 OK
  ```json
  {
    "success": true,
    "data": {
      "id": "string",
      "title": "string",
      "description": "string",
      "status": "todo | in-progress | done",
      "priority": "low | medium | high | urgent",
      "tags": ["string"],
      "dueDate": "ISO 8601 datetime string",
      "createdAt": "ISO 8601 datetime string",
      "updatedAt": "ISO 8601 datetime string",
      "userId": "string",
      "isCompleted": boolean
    },
    "message": "Task updated successfully"
  }
  ```
- Error: 400 Bad Request (validation errors)
- Error: 401 Unauthorized (invalid token)
- Error: 403 Forbidden (user trying to access other user's tasks)
- Error: 404 Not Found (task or user doesn't exist)

### DELETE /api/{user_id}/tasks/{task_id}
Delete a specific task

**Request:**
- Method: DELETE
- Headers:
  - Authorization: Bearer `<token>`
  - Content-Type: application/json

**Response:**
- Success: 200 OK
  ```json
  {
    "success": true,
    "message": "Task deleted successfully",
    "data": null
  }
  ```
- Error: 401 Unauthorized (invalid token)
- Error: 403 Forbidden (user trying to access other user's tasks)
- Error: 404 Not Found (task or user doesn't exist)

### POST /api/auth/login
Authenticate user and return JWT token

**Request:**
- Method: POST
- Headers:
  - Content-Type: application/json
- Body:
  ```json
  {
    "email": "string",
    "password": "string"
  }
  ```

**Response:**
- Success: 200 OK
  ```json
  {
    "success": true,
    "data": {
      "token": "string",
      "user": {
        "id": "string",
        "email": "string",
        "name": "string"
      }
    },
    "message": "Login successful"
  }
  ```
- Error: 400 Bad Request (validation errors)
- Error: 401 Unauthorized (invalid credentials)

### POST /api/auth/signup
Register a new user

**Request:**
- Method: POST
- Headers:
  - Content-Type: application/json
- Body:
  ```json
  {
    "email": "string",
    "password": "string",
    "name": "string"
  }
  ```

**Response:**
- Success: 201 Created
  ```json
    {
    "success": true,
    "data": {
      "token": "string",
      "user": {
        "id": "string",
        "email": "string",
        "name": "string"
      }
    },
    "message": "Account created successfully"
  }
  ```
- Error: 400 Bad Request (validation errors or duplicate email)