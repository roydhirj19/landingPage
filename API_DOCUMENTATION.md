# RTSP Overlay API Documentation

## Overview
The RTSP Overlay API provides endpoints for managing video stream overlays. It allows you to create, read, update, and delete overlay configurations that can be applied to video streams.

## Base URL
```
http://localhost:5000
```


## Authentication
Currently, the API does not require authentication. In a production environment, you should implement proper authentication mechanisms.

## Endpoints

### 1. Health Check

#### GET /
Check if the API is running.

**Response:**
```json
{
  "message": "RTSP Overlay API is running",
  "version": "1.0.0",
  "status": "healthy",
  "endpoints": {
    "overlays": "/api/overlays",
    "health": "/"
  }
}
```

#### GET /health
Simple health check endpoint.

**Response:**
```json
{
  "status": "healthy",
  "message": "API is running"
}
```

### 2. Overlay Management

#### POST /api/overlays
Create a new overlay.

**Request Body:**
```json
{
  "name": "string (required)",
  "type": "text|image (required)",
  "content": "string (required)",
  "position": {
    "x": "number (required)",
    "y": "number (required)"
  },
  "size": {
    "width": "number (required)",
    "height": "number (required)"
  }
}
```

**Example Request:**
```json
{
  "name": "Company Logo",
  "type": "image",
  "content": "https://example.com/logo.png",
  "position": {
    "x": 100,
    "y": 50
  },
  "size": {
    "width": 200,
    "height": 100
  }
}
```

**Response:**
```json
{
  "id": "507f1f77bcf86cd799439011",
  "message": "Overlay created successfully"
}
```

**Error Responses:**
- `400 Bad Request`: Missing required fields
```json
{
  "error": "Missing fields"
}
```

#### GET /api/overlays
Retrieve all overlays.

**Response:**
```json
[
  {
    "id": "507f1f77bcf86cd799439011",
    "name": "Company Logo",
    "type": "image",
    "content": "https://example.com/logo.png",
    "position": {
      "x": 100,
      "y": 50
    },
    "size": {
      "width": 200,
      "height": 100
    },
    "createdAt": "2024-01-15T10:30:00.000Z"
  }
]
```

#### PUT /api/overlays/{id}
Update an existing overlay.

**Request Body:**
```json
{
  "position": {
    "x": 150,
    "y": 75
  },
  "size": {
    "width": 250,
    "height": 125
  },
  "content": "Updated content"
}
```

**Note:** You can update any combination of `position`, `size`, and `content` fields.

**Response:**
```json
{
  "message": "Overlay updated successfully"
}
```

**Error Responses:**
- `400 Bad Request`: No valid fields to update
```json
{
  "error": "No valid fields to update"
}
```
- `404 Not Found`: Overlay not found
```json
{
  "error": "Overlay not found"
}
```

#### DELETE /api/overlays/{id}
Delete an overlay.

**Response:**
```json
{
  "message": "Overlay deleted successfully"
}
```

**Error Responses:**
- `404 Not Found`: Overlay not found
```json
{
  "error": "Overlay not found"
}
```

## Data Models

### Overlay Object
```json
{
  "id": "string (MongoDB ObjectId)",
  "name": "string",
  "type": "text|image",
  "content": "string",
  "position": {
    "x": "number",
    "y": "number"
  },
  "size": {
    "width": "number",
    "height": "number"
  },
  "createdAt": "string (ISO 8601 date)"
}
```

### Field Descriptions

- **id**: Unique identifier (auto-generated MongoDB ObjectId)
- **name**: Display name for the overlay
- **type**: Type of overlay content (`text` or `image`)
- **content**: 
  - For text overlays: The text content to display
  - For image overlays: URL to the image resource
- **position**: 
  - **x**: Horizontal position in pixels from the left edge
  - **y**: Vertical position in pixels from the top edge
- **size**:
  - **width**: Width of the overlay in pixels
  - **height**: Height of the overlay in pixels
- **createdAt**: Timestamp when the overlay was created

## Error Handling

The API uses standard HTTP status codes:

- `200 OK`: Successful request
- `201 Created`: Resource created successfully
- `400 Bad Request`: Invalid request data
- `404 Not Found`: Resource not found
- `500 Internal Server Error`: Server error

All error responses include an `error` field with a descriptive message.

## Example Usage

### Creating a Text Overlay
```bash
curl -X POST http://localhost:5000/api/overlays \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Welcome Text",
    "type": "text",
    "content": "Welcome to our stream!",
    "position": {"x": 50, "y": 30},
    "size": {"width": 300, "height": 50}
  }'
```

### Creating an Image Overlay
```bash
curl -X POST http://localhost:5000/api/overlays \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Sponsor Logo",
    "type": "image",
    "content": "https://example.com/sponsor-logo.png",
    "position": {"x": 400, "y": 20},
    "size": {"width": 150, "height": 75}
  }'
```

### Retrieving All Overlays
```bash
curl -X GET http://localhost:5000/api/overlays
```

### Updating an Overlay
```bash
curl -X PUT http://localhost:5000/api/overlays/507f1f77bcf86cd799439011 \
  -H "Content-Type: application/json" \
  -d '{
    "position": {"x": 200, "y": 100},
    "size": {"width": 400, "height": 100}
  }'
```

### Deleting an Overlay
```bash
curl -X DELETE http://localhost:5000/api/overlays/507f1f77bcf86cd799439011
```

## Rate Limiting
Currently, no rate limiting is implemented. In production, consider implementing rate limiting to prevent abuse.

## CORS Configuration
The API is configured to accept requests from:
- `http://localhost:3000`
- `http://localhost:5173`

For production, update the CORS configuration in the environment variables.

## Database
The API uses MongoDB to store overlay data. The default database name is `rtsp_overlay_db` with a collection named `overlays`.

## Development vs Production
- **Development**: Debug mode enabled, local MongoDB connection
- **Production**: Debug mode disabled, secure MongoDB connection (recommended: MongoDB Atlas)

## Support
For issues or questions, please refer to the project documentation or contact the development team.
