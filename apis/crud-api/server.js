require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const helmet = require('helmet');
const morgan = require('morgan');
const itemsRouter = require('./routes/items');
const { errorHandler, notFoundHandler } = require('./middleware/errorHandler');

const app = express();
const PORT = process.env.PORT || 5001;
const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://testuser:testpass@localhost:27017/cruddb?authSource=admin';

// Middleware
app.use(helmet());  // Security headers
app.use(cors());    // Enable CORS for all origins
app.use(morgan('combined'));  // HTTP request logging
app.use(express.json());  // Parse JSON bodies
app.use(express.urlencoded({ extended: true }));  // Parse URL-encoded bodies

// Database connection
mongoose.connect(MONGODB_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true
})
.then(() => {
  console.log('✓ Connected to MongoDB successfully');
  console.log(`  Database: ${mongoose.connection.name}`);
})
.catch(err => {
  console.error('✗ MongoDB connection error:', err.message);
  process.exit(1);
});

// Health check endpoint
app.get('/health', async (req, res) => {
  try {
    // Check database connection
    const dbState = mongoose.connection.readyState;
    const dbStatus = dbState === 1 ? 'connected' : 'disconnected';

    if (dbState !== 1) {
      return res.status(503).json({
        status: 'unhealthy',
        database: dbStatus,
        timestamp: new Date().toISOString()
      });
    }

    // Ping database
    await mongoose.connection.db.admin().ping();

    res.json({
      status: 'healthy',
      database: dbStatus,
      timestamp: new Date().toISOString()
    });
  } catch (error) {
    res.status(503).json({
      status: 'unhealthy',
      error: error.message,
      timestamp: new Date().toISOString()
    });
  }
});

// API routes
app.use('/api/items', itemsRouter);

// Stats endpoint (placed here to avoid conflict with :id route)
app.get('/api/stats', itemsRouter);

// Root endpoint
app.get('/', (req, res) => {
  res.json({
    message: 'CRUD API for QA Automation Practice Environment',
    version: '1.0.0',
    endpoints: {
      health: '/health',
      items: '/api/items',
      stats: '/api/stats'
    },
    documentation: 'https://github.com/qa-practice-env'
  });
});

// 404 handler (must be after all routes)
app.use(notFoundHandler);

// Error handler (must be last)
app.use(errorHandler);

// Graceful shutdown
process.on('SIGTERM', async () => {
  console.log('SIGTERM signal received: closing HTTP server');
  await mongoose.connection.close();
  process.exit(0);
});

process.on('SIGINT', async () => {
  console.log('SIGINT signal received: closing HTTP server');
  await mongoose.connection.close();
  process.exit(0);
});

// Start server
app.listen(PORT, '0.0.0.0', () => {
  console.log('===========================================');
  console.log(`✓ CRUD API server running on port ${PORT}`);
  console.log(`  Environment: ${process.env.NODE_ENV || 'development'}`);
  console.log(`  MongoDB: ${MONGODB_URI.replace(/\/\/.*:.*@/, '//****:****@')}`);
  console.log('===========================================');
});

module.exports = app;
