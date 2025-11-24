# API Documentation

Base URL: `http://localhost:5000/api`

All protected routes require a JWT token in the Authorization header:
```
Authorization: Bearer <token>
```

## Authentication Endpoints

### Register User
**POST** `/auth/register`

**Request Body:**
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123"
}
```

**cURL Example:**
```bash
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "name": "John Doe",
    "email": "john@example.com",
    "password": "password123"
  }'
```

**Response (201):**
```json
{
  "success": true,
  "message": "User registered successfully",
  "data": {
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
    "user": {
      "id": "507f1f77bcf86cd799439011",
      "name": "John Doe",
      "email": "john@example.com",
      "profile": {
        "bio": "",
        "avatar": ""
      }
    }
  }
}
```

---

### Login User
**POST** `/auth/login`

**Request Body:**
```json
{
  "email": "john@example.com",
  "password": "password123"
}
```

**cURL Example:**
```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "john@example.com",
    "password": "password123"
  }'
```

**Response (200):**
```json
{
  "success": true,
  "message": "Login successful",
  "data": {
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
    "user": {
      "id": "507f1f77bcf86cd799439011",
      "name": "John Doe",
      "email": "john@example.com",
      "profile": {
        "bio": "",
        "avatar": ""
      }
    }
  }
}
```

---

### Get Current User
**GET** `/auth/me`

**Headers:**
```
Authorization: Bearer <token>
```

**cURL Example:**
```bash
curl -X GET http://localhost:5000/api/auth/me \
  -H "Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
```

**Response (200):**
```json
{
  "success": true,
  "data": {
    "user": {
      "id": "507f1f77bcf86cd799439011",
      "name": "John Doe",
      "email": "john@example.com",
      "profile": {
        "bio": "",
        "avatar": ""
      }
    }
  }
}
```

---

## User Profile Endpoints

### Get User Profile
**GET** `/users/profile`

**Headers:**
```
Authorization: Bearer <token>
```

**cURL Example:**
```bash
curl -X GET http://localhost:5000/api/users/profile \
  -H "Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
```

**Response (200):**
```json
{
  "success": true,
  "data": {
    "user": {
      "id": "507f1f77bcf86cd799439011",
      "name": "John Doe",
      "email": "john@example.com",
      "profile": {
        "bio": "Software developer",
        "avatar": "https://example.com/avatar.jpg"
      },
      "createdAt": "2024-01-01T00:00:00.000Z"
    }
  }
}
```

---

### Update User Profile
**PUT** `/users/profile`

**Headers:**
```
Authorization: Bearer <token>
```

**Request Body:**
```json
{
  "name": "John Updated",
  "profile": {
    "bio": "Updated bio",
    "avatar": "https://example.com/new-avatar.jpg"
  }
}
```

**cURL Example:**
```bash
curl -X PUT http://localhost:5000/api/users/profile \
  -H "Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..." \
  -H "Content-Type: application/json" \
  -d '{
    "name": "John Updated",
    "profile": {
      "bio": "Updated bio",
      "avatar": "https://example.com/new-avatar.jpg"
    }
  }'
```

**Response (200):**
```json
{
  "success": true,
  "message": "Profile updated successfully",
  "data": {
    "user": {
      "id": "507f1f77bcf86cd799439011",
      "name": "John Updated",
      "email": "john@example.com",
      "profile": {
        "bio": "Updated bio",
        "avatar": "https://example.com/new-avatar.jpg"
      }
    }
  }
}
```

---

## Notes Endpoints

### Get All Notes
**GET** `/notes`

**Query Parameters:**
- `page` (optional): Page number (default: 1)
- `limit` (optional): Items per page (default: 10)
- `search` (optional): Search term for title/content
- `tag` (optional): Filter by tag
- `sort` (optional): Sort order (default: "-createdAt")

**Headers:**
```
Authorization: Bearer <token>
```

**cURL Example:**
```bash
curl -X GET "http://localhost:5000/api/notes?page=1&limit=10&search=test" \
  -H "Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
```

**Response (200):**
```json
{
  "success": true,
  "data": {
    "notes": [
      {
        "_id": "507f1f77bcf86cd799439012",
        "title": "My Note",
        "content": "Note content here",
        "tags": ["work", "important"],
        "isPinned": false,
        "user": "507f1f77bcf86cd799439011",
        "createdAt": "2024-01-01T00:00:00.000Z",
        "updatedAt": "2024-01-01T00:00:00.000Z"
      }
    ],
    "pagination": {
      "page": 1,
      "limit": 10,
      "total": 1,
      "pages": 1
    }
  }
}
```

---

### Get Single Note
**GET** `/notes/:id`

**Headers:**
```
Authorization: Bearer <token>
```

**cURL Example:**
```bash
curl -X GET http://localhost:5000/api/notes/507f1f77bcf86cd799439012 \
  -H "Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
```

**Response (200):**
```json
{
  "success": true,
  "data": {
    "note": {
      "_id": "507f1f77bcf86cd799439012",
      "title": "My Note",
      "content": "Note content here",
      "tags": ["work", "important"],
      "isPinned": false,
      "user": "507f1f77bcf86cd799439011",
      "createdAt": "2024-01-01T00:00:00.000Z",
      "updatedAt": "2024-01-01T00:00:00.000Z"
    }
  }
}
```

---

### Create Note
**POST** `/notes`

**Headers:**
```
Authorization: Bearer <token>
```

**Request Body:**
```json
{
  "title": "New Note",
  "content": "This is the note content",
  "tags": ["personal", "reminder"],
  "isPinned": false
}
```

**cURL Example:**
```bash
curl -X POST http://localhost:5000/api/notes \
  -H "Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..." \
  -H "Content-Type: application/json" \
  -d '{
    "title": "New Note",
    "content": "This is the note content",
    "tags": ["personal", "reminder"],
    "isPinned": false
  }'
```

**Response (201):**
```json
{
  "success": true,
  "message": "Note created successfully",
  "data": {
    "note": {
      "_id": "507f1f77bcf86cd799439013",
      "title": "New Note",
      "content": "This is the note content",
      "tags": ["personal", "reminder"],
      "isPinned": false,
      "user": "507f1f77bcf86cd799439011",
      "createdAt": "2024-01-01T00:00:00.000Z",
      "updatedAt": "2024-01-01T00:00:00.000Z"
    }
  }
}
```

---

### Update Note
**PUT** `/notes/:id`

**Headers:**
```
Authorization: Bearer <token>
```

**Request Body:**
```json
{
  "title": "Updated Note",
  "content": "Updated content",
  "tags": ["work"],
  "isPinned": true
}
```

**cURL Example:**
```bash
curl -X PUT http://localhost:5000/api/notes/507f1f77bcf86cd799439012 \
  -H "Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..." \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Updated Note",
    "content": "Updated content",
    "tags": ["work"],
    "isPinned": true
  }'
```

**Response (200):**
```json
{
  "success": true,
  "message": "Note updated successfully",
  "data": {
    "note": {
      "_id": "507f1f77bcf86cd799439012",
      "title": "Updated Note",
      "content": "Updated content",
      "tags": ["work"],
      "isPinned": true,
      "user": "507f1f77bcf86cd799439011",
      "createdAt": "2024-01-01T00:00:00.000Z",
      "updatedAt": "2024-01-01T01:00:00.000Z"
    }
  }
}
```

---

### Delete Note
**DELETE** `/notes/:id`

**Headers:**
```
Authorization: Bearer <token>
```

**cURL Example:**
```bash
curl -X DELETE http://localhost:5000/api/notes/507f1f77bcf86cd799439012 \
  -H "Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
```

**Response (200):**
```json
{
  "success": true,
  "message": "Note deleted successfully"
}
```

---

## Error Responses

All endpoints may return error responses in the following format:

**400 Bad Request (Validation Error):**
```json
{
  "success": false,
  "message": "Validation failed",
  "errors": [
    {
      "msg": "Email is required",
      "param": "email",
      "location": "body"
    }
  ]
}
```

**401 Unauthorized:**
```json
{
  "success": false,
  "message": "Not authorized to access this route"
}
```

**404 Not Found:**
```json
{
  "success": false,
  "message": "Note not found"
}
```

**500 Internal Server Error:**
```json
{
  "success": false,
  "message": "Server error"
}
```

---

## Postman Collection

You can import the following collection into Postman:

1. Create a new collection named "Notes App API"
2. Set collection variable: `baseUrl` = `http://localhost:5000/api`
3. Set collection variable: `token` = (leave empty, will be set after login)
4. Add a pre-request script to the collection:
```javascript
if (pm.collectionVariables.get("token")) {
    pm.request.headers.add({
        key: "Authorization",
        value: "Bearer " + pm.collectionVariables.get("token")
    });
}
```

5. For login/register requests, add a test script to save the token:
```javascript
if (pm.response.code === 200 || pm.response.code === 201) {
    const jsonData = pm.response.json();
    if (jsonData.data && jsonData.data.token) {
        pm.collectionVariables.set("token", jsonData.data.token);
    }
}
```


