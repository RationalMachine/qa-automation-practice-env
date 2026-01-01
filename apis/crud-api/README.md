# CRUD API - QA Automation Practice Environment

RESTful CRUD API built with Node.js, Express, and MongoDB for practicing API test automation.

## Features

- Full CRUD operations (Create, Read, Update, Delete)
- Advanced filtering and searching
- Pagination and sorting
- Bulk operations
- Aggregate statistics
- Comprehensive error handling
- Input validation with Joi
- CORS enabled for cross-origin requests
- Security headers with Helmet
- Request logging with Morgan

## Endpoints

### Health Check
```
GET /health
```
Returns API and database health status.

### List All Items
```
GET /api/items?category=Electronics&sort=price&order=desc&limit=20&offset=0&search=laptop
```

**Query Parameters:**
- `category` - Filter by category (Electronics, Books, Clothing, Home, Sports)
- `sort` - Sort field (price, name, createdAt, stock, updatedAt)
- `order` - Sort order (asc, desc)
- `limit` - Items per page (default: 10, max: 100)
- `offset` - Skip N items (default: 0)
- `search` - Text search on name and description

**Response:**
```json
{
  "data": [...],
  "metadata": {
    "total": 100,
    "limit": 10,
    "offset": 0,
    "hasMore": true
  }
}
```

### Get Single Item
```
GET /api/items/:id
```

### Create Item
```
POST /api/items
Content-Type: application/json

{
  "name": "New Product",
  "description": "Product description",
  "price": 29.99,
  "category": "Electronics",
  "stock": 50,
  "tags": ["new", "sale"],
  "metadata": { "brand": "TechCo" }
}
```

### Update Item (Full)
```
PUT /api/items/:id
Content-Type: application/json

{
  "name": "Updated Product",
  "price": 39.99,
  "stock": 45
}
```

### Update Item (Partial)
```
PATCH /api/items/:id
Content-Type: application/json

{
  "price": 34.99
}
```

### Delete Item
```
DELETE /api/items/:id
```

### Bulk Create
```
POST /api/items/bulk
Content-Type: application/json

[
  { "name": "Item 1", "price": 10.99 },
  { "name": "Item 2", "price": 20.99 }
]
```

### Bulk Delete
```
DELETE /api/items/bulk
Content-Type: application/json

{
  "ids": ["item-001", "item-002", "item-003"]
}
```

### Get Statistics
```
GET /api/stats
```

Returns aggregate statistics including total items, average price, category breakdown, etc.

## Running Locally

### Prerequisites
- Node.js 18+
- MongoDB running on port 27017

### Install Dependencies
```bash
npm install
```

### Start Server
```bash
npm start

# Or with auto-reload for development
npm run dev
```

### Seed Database (Optional)
```bash
npm run seed
```

## Environment Variables

Create a `.env` file:

```env
PORT=5001
MONGODB_URI=mongodb://testuser:testpass@localhost:27017/cruddb?authSource=admin
NODE_ENV=development
```

## Error Responses

All errors follow this format:

```json
{
  "error": "Error message",
  "code": "ERROR_CODE",
  "details": [...]
}
```

**Error Codes:**
- `VALIDATION_ERROR` - Request validation failed (400)
- `NOT_FOUND` - Resource not found (404)
- `DUPLICATE_ERROR` - Duplicate item (409)
- `DATABASE_ERROR` - Database connection failed (503)
- `INTERNAL_ERROR` - Internal server error (500)

## Testing Examples

### Using curl

```bash
# List all items
curl http://localhost:5001/api/items

# Get specific item
curl http://localhost:5001/api/items/item-001

# Create new item
curl -X POST http://localhost:5001/api/items \
  -H "Content-Type: application/json" \
  -d '{"name":"Test Item","price":19.99}'

# Update item
curl -X PATCH http://localhost:5001/api/items/item-001 \
  -H "Content-Type: application/json" \
  -d '{"price":24.99}'

# Delete item
curl -X DELETE http://localhost:5001/api/items/item-001

# Search items
curl "http://localhost:5001/api/items?search=laptop&category=Electronics"

# Get statistics
curl http://localhost:5001/api/stats
```

### Using Python (requests)

```python
import requests

BASE_URL = "http://localhost:5001"

# Get all items
response = requests.get(f"{BASE_URL}/api/items")
print(response.json())

# Create item
new_item = {
    "name": "Test Product",
    "price": 29.99,
    "category": "Electronics"
}
response = requests.post(f"{BASE_URL}/api/items", json=new_item)
print(response.status_code)  # 201 Created

# Update item
response = requests.patch(
    f"{BASE_URL}/api/items/item-001",
    json={"price": 39.99}
)
```

### Using JavaScript (Axios)

```javascript
const axios = require('axios');

const BASE_URL = 'http://localhost:5001';

// Get all items
axios.get(`${BASE_URL}/api/items`)
  .then(response => console.log(response.data))
  .catch(error => console.error(error.response.data));

// Create item
axios.post(`${BASE_URL}/api/items`, {
  name: 'Test Product',
  price: 29.99
})
  .then(response => console.log(response.data))
  .catch(error => console.error(error.response.data));
```

## Database Schema

**Item Collection:**
```javascript
{
  id: String (unique, required),
  name: String (required, 1-200 chars),
  description: String (max 1000 chars),
  price: Number (required, >= 0),
  category: String,
  stock: Number (>= 0, default: 0),
  tags: [String],
  metadata: Object,
  createdAt: Date (auto),
  updatedAt: Date (auto)
}
```

## License

MIT License - QA Automation Practice Environment
