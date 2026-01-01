/**
 * Seed script to populate MongoDB with sample data
 * Run: npm run seed
 *
 * Note: The MongoDB init.js script already seeds data on first startup.
 * This script is provided for manual re-seeding if needed.
 */

require('dotenv').config();
const mongoose = require('mongoose');
const Item = require('../models/Item');

const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://testuser:testpass@localhost:27017/cruddb?authSource=admin';

// Sample items (matching MongoDB init.js)
const sampleItems = [
  {
    id: 'seed-001',
    name: 'Test Item 1',
    description: 'This is a test item created by seed script',
    price: 29.99,
    category: 'Electronics',
    stock: 50,
    tags: ['test', 'sample', 'electronics']
  },
  {
    id: 'seed-002',
    name: 'Test Item 2',
    description: 'Another test item for API testing',
    price: 49.99,
    category: 'Books',
    stock: 30,
    tags: ['test', 'sample', 'books']
  }
];

async function seed() {
  try {
    // Connect to database
    console.log('Connecting to MongoDB...');
    await mongoose.connect(MONGODB_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true
    });
    console.log('✓ Connected to MongoDB');

    // Clear existing data
    console.log('Clearing existing items...');
    await Item.deleteMany({});
    console.log('✓ Cleared existing items');

    // Insert sample data
    console.log('Inserting sample items...');
    const items = await Item.insertMany(sampleItems);
    console.log(`✓ Inserted ${items.length} items`);

    console.log('\nSample items:');
    items.forEach(item => {
      console.log(`  - ${item.name} (${item.id})`);
    });

    console.log('\n===========================================');
    console.log('Seed completed successfully!');
    console.log('===========================================');

    process.exit(0);
  } catch (error) {
    console.error('Error seeding database:', error);
    process.exit(1);
  }
}

// Run seed if executed directly
if (require.main === module) {
  seed();
}

module.exports = seed;
