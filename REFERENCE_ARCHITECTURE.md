```
# System Architecture Reference

## Port Allocation
- 3001: E-commerce App
- 3002: Banking App
- 3003: Admin Dashboard
- 3004: React SPA
- 5001: CRUD API
- 5002: Auth API
- 5003: File API
- 5004: Rate-Limited API
- 4444: Selenium Hub
- 4442-4443: Selenium internal ports
- 5432: PostgreSQL
- 3306: MySQL
- 27017: MongoDB
- 1080: MockServer
- 8080: File Server
- 3000: Grafana
- 8888: API Docs

## Database Connections
```
PostgreSQL: postgresql://testuser:testpass@postgres:5432/ecommerce
MySQL: mysql://testuser:testpass@mysql:3306/banking
MongoDB: mongodb://testuser:testpass@mongo:27017/cruddb
```

## Service Dependencies
```
ecommerce-app → postgres
banking-app → mysql
crud-api → mongo
auth-api → postgres
chrome/firefox/edge-nodes → selenium-hub
```

## Network
All services on: `qa-network` (bridge driver)

## Volumes
- postgres-data
- mysql-data
- mongo-data
- file-uploads
- grafana-data
```