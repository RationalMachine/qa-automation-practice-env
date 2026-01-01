```markdown
# API Specifications Reference

## CRUD API (Port 5001)

### GET /api/items
Query Params: category, sort, order, limit, offset, search
Response: { data: [...], metadata: { total, limit, offset, hasMore } }

### POST /api/items
Body: { name, description, price, category, stock }
Response: 201 Created + item object

### GET /api/items/:id
Response: 200 OK + item object OR 404 Not Found

### PUT /api/items/:id
Body: Complete item object
Response: 200 OK + updated item

### DELETE /api/items/:id
Response: 204 No Content OR 404 Not Found

## Auth API (Port 5002)

### POST /api/auth/register
Body: { username, email, password }
Response: 201 Created + { user, token }

### POST /api/auth/login
Body: { username, password }
Response: 200 OK + { user, token, refreshToken }

### POST /api/auth/refresh
Body: { refreshToken }
Response: 200 OK + { token }

### GET /api/auth/me
Headers: Authorization: Bearer <token>
Response: 200 OK + user object

## Common Response Formats

### Success
```json
{
  "data": {...},
  "message": "Success"
}
```

### Error
```json
{
  "error": "Error message",
  "code": "ERROR_CODE",
  "details": [...]
}
```

### Status Codes
- 200: Success
- 201: Created
- 204: No Content
- 400: Bad Request
- 401: Unauthorized
- 404: Not Found
- 422: Validation Error
- 429: Too Many Requests
- 500: Internal Error
```