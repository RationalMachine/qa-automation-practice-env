const express = require('express');
const router = express.Router();
const { v4: uuidv4 } = require('uuid');
const Item = require('../models/Item');
const { validate } = require('../middleware/validation');

/**
 * GET /api/items
 * Get all items with filtering, sorting, pagination, and search
 * Query params: category, sort, order, limit, offset, search
 */
router.get('/', async (req, res, next) => {
  try {
    const {
      category,
      sort = 'createdAt',
      order = 'asc',
      limit = 10,
      offset = 0,
      search
    } = req.query;

    // Build query
    const query = {};
    if (category) {
      query.category = category;
    }
    if (search) {
      query.$text = { $search: search };
    }

    // Parse and validate pagination
    const limitNum = Math.min(parseInt(limit) || 10, 100);  // Max 100
    const offsetNum = parseInt(offset) || 0;

    // Build sort object
    const sortOrder = order.toLowerCase() === 'desc' ? -1 : 1;
    const sortObj = { [sort]: sortOrder };

    // Execute query with count
    const [items, total] = await Promise.all([
      Item.find(query)
        .sort(sortObj)
        .limit(limitNum)
        .skip(offsetNum)
        .lean(),
      Item.countDocuments(query)
    ]);

    // Return response matching API spec
    res.json({
      data: items.map(item => {
        const { _id, __v, ...rest } = item;
        return rest;
      }),
      metadata: {
        total,
        limit: limitNum,
        offset: offsetNum,
        hasMore: (offsetNum + limitNum) < total
      }
    });
  } catch (error) {
    next(error);
  }
});

/**
 * GET /api/items/:id
 * Get single item by ID
 */
router.get('/:id', async (req, res, next) => {
  try {
    const item = await Item.findByCustomId(req.params.id);

    if (!item) {
      return res.status(404).json({
        error: 'Item not found',
        code: 'NOT_FOUND'
      });
    }

    res.json({ data: item.toJSON() });
  } catch (error) {
    next(error);
  }
});

/**
 * POST /api/items
 * Create new item
 */
router.post('/', validate('createItem'), async (req, res, next) => {
  try {
    const itemData = {
      id: uuidv4(),
      ...req.body
    };

    const item = new Item(itemData);
    await item.save();

    res.status(201).json({
      data: item.toJSON(),
      message: 'Item created successfully'
    });
  } catch (error) {
    next(error);
  }
});

/**
 * PUT /api/items/:id
 * Full update of item
 */
router.put('/:id', validate('updateItem'), async (req, res, next) => {
  try {
    const item = await Item.findOneAndUpdate(
      { id: req.params.id },
      req.body,
      { new: true, runValidators: true }
    );

    if (!item) {
      return res.status(404).json({
        error: 'Item not found',
        code: 'NOT_FOUND'
      });
    }

    res.json({
      data: item.toJSON(),
      message: 'Item updated successfully'
    });
  } catch (error) {
    next(error);
  }
});

/**
 * PATCH /api/items/:id
 * Partial update of item
 */
router.patch('/:id', validate('updateItem'), async (req, res, next) => {
  try {
    const item = await Item.findOneAndUpdate(
      { id: req.params.id },
      { $set: req.body },
      { new: true, runValidators: true }
    );

    if (!item) {
      return res.status(404).json({
        error: 'Item not found',
        code: 'NOT_FOUND'
      });
    }

    res.json({
      data: item.toJSON(),
      message: 'Item updated successfully'
    });
  } catch (error) {
    next(error);
  }
});

/**
 * DELETE /api/items/:id
 * Delete item by ID
 */
router.delete('/:id', async (req, res, next) => {
  try {
    const item = await Item.findOneAndDelete({ id: req.params.id });

    if (!item) {
      return res.status(404).json({
        error: 'Item not found',
        code: 'NOT_FOUND'
      });
    }

    res.status(204).send();
  } catch (error) {
    next(error);
  }
});

/**
 * POST /api/items/bulk
 * Bulk create items
 */
router.post('/bulk', validate('bulkCreate'), async (req, res, next) => {
  try {
    // Add unique IDs to each item
    const itemsWithIds = req.body.map(item => ({
      id: uuidv4(),
      ...item
    }));

    const items = await Item.insertMany(itemsWithIds);

    res.status(201).json({
      data: items.map(item => item.toJSON()),
      message: `${items.length} items created successfully`
    });
  } catch (error) {
    next(error);
  }
});

/**
 * DELETE /api/items/bulk
 * Bulk delete items
 */
router.delete('/bulk', validate('bulkDelete'), async (req, res, next) => {
  try {
    const { ids } = req.body;

    const result = await Item.deleteMany({
      id: { $in: ids }
    });

    res.json({
      message: `${result.deletedCount} items deleted successfully`,
      deletedCount: result.deletedCount
    });
  } catch (error) {
    next(error);
  }
});

/**
 * GET /api/stats
 * Get aggregate statistics
 */
router.get('/stats', async (req, res, next) => {
  try {
    const stats = await Item.aggregate([
      {
        $group: {
          _id: null,
          totalItems: { $sum: 1 },
          totalValue: { $sum: { $multiply: ['$price', '$stock'] } },
          averagePrice: { $avg: '$price' },
          minPrice: { $min: '$price' },
          maxPrice: { $max: '$price' },
          totalStock: { $sum: '$stock' }
        }
      },
      {
        $project: {
          _id: 0,
          totalItems: 1,
          totalValue: { $round: ['$totalValue', 2] },
          averagePrice: { $round: ['$averagePrice', 2] },
          minPrice: { $round: ['$minPrice', 2] },
          maxPrice: { $round: ['$maxPrice', 2] },
          totalStock: 1
        }
      }
    ]);

    // Get category breakdown
    const categoryStats = await Item.aggregate([
      {
        $group: {
          _id: '$category',
          count: { $sum: 1 },
          avgPrice: { $avg: '$price' }
        }
      },
      {
        $project: {
          category: '$_id',
          count: 1,
          avgPrice: { $round: ['$avgPrice', 2] },
          _id: 0
        }
      },
      { $sort: { count: -1 } }
    ]);

    res.json({
      data: {
        overall: stats[0] || {},
        byCategory: categoryStats
      }
    });
  } catch (error) {
    next(error);
  }
});

module.exports = router;
