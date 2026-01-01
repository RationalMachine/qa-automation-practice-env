
```markdown
# Test Scenarios Reference

## UI Testing Scenarios (E-commerce App)

### Login Tests
1. Valid credentials → Success
2. Invalid password → Error message
3. Non-existent user → Error message
4. Empty fields → Validation errors
5. SQL injection attempts → Handled safely

### Shopping Cart
1. Add item → Item appears in cart
2. Update quantity → Total updates
3. Remove item → Item disappears
4. Checkout → Order created
5. Empty cart → Appropriate message

### Product Catalog
1. Filter by category → Filtered results
2. Sort by price → Sorted correctly
3. Search by name → Search results
4. Pagination → Next/prev pages
5. Out of stock → Displayed correctly

## API Testing Scenarios

### CRUD Operations
1. Create item → 201 + item
2. Get all items → 200 + array
3. Get single item → 200 + item
4. Update item → 200 + updated
5. Delete item → 204

### Error Scenarios
1. Missing required field → 400
2. Invalid ID → 404
3. Duplicate entry → 409
4. Malformed JSON → 400
5. Rate limit exceeded → 429

## Database Testing

### Data Validation
1. Price cannot be negative
2. Stock cannot be negative
3. Email must be unique
4. Foreign keys enforced
5. Cascade deletes work

## Performance Testing

### Load Testing
1. Page load < 3 seconds
2. API response < 500ms
3. Database query < 100ms
4. Concurrent users: 10+
5. Search response < 1s

## Security Testing

### Authentication
1. Protected routes require login
2. Tokens expire correctly
3. Password hashing works
4. SQL injection prevented
5. XSS attacks prevented
```