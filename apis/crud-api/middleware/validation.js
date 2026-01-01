const Joi = require('joi');

// Validation schemas
const schemas = {
  createItem: Joi.object({
    name: Joi.string().min(1).max(200).required(),
    description: Joi.string().max(1000).allow(''),
    price: Joi.number().min(0).required(),
    category: Joi.string().allow(''),
    stock: Joi.number().integer().min(0).default(0),
    tags: Joi.array().items(Joi.string()),
    metadata: Joi.object()
  }),

  updateItem: Joi.object({
    name: Joi.string().min(1).max(200),
    description: Joi.string().max(1000).allow(''),
    price: Joi.number().min(0),
    category: Joi.string().allow(''),
    stock: Joi.number().integer().min(0),
    tags: Joi.array().items(Joi.string()),
    metadata: Joi.object()
  }).min(1),  // At least one field required for update

  bulkCreate: Joi.array().items(Joi.object({
    name: Joi.string().min(1).max(200).required(),
    description: Joi.string().max(1000).allow(''),
    price: Joi.number().min(0).required(),
    category: Joi.string().allow(''),
    stock: Joi.number().integer().min(0).default(0),
    tags: Joi.array().items(Joi.string()),
    metadata: Joi.object()
  })).min(1).max(100),  // Limit bulk operations

  bulkDelete: Joi.object({
    ids: Joi.array().items(Joi.string()).min(1).max(100).required()
  })
};

// Validation middleware factory
const validate = (schemaName) => {
  return (req, res, next) => {
    const schema = schemas[schemaName];

    if (!schema) {
      return res.status(500).json({
        error: 'Validation schema not found',
        code: 'VALIDATION_ERROR'
      });
    }

    const { error, value } = schema.validate(req.body, {
      abortEarly: false,  // Return all errors
      stripUnknown: true  // Remove unknown fields
    });

    if (error) {
      const details = error.details.map(detail => ({
        field: detail.path.join('.'),
        message: detail.message
      }));

      return res.status(400).json({
        error: 'Validation failed',
        code: 'VALIDATION_ERROR',
        details
      });
    }

    // Replace req.body with validated and sanitized value
    req.body = value;
    next();
  };
};

module.exports = { validate, schemas };
