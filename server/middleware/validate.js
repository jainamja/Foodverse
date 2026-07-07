const { validationResult } = require('express-validator');

/**
 * Validation middleware
 * Runs after express-validator check chains.
 * If validation errors exist, returns 400 with error details.
 * Otherwise passes to next handler.
 */
const validate = (req, res, next) => {
  const errors = validationResult(req);

  if (!errors.isEmpty()) {
    // Extract error messages into a readable array
    const extractedErrors = errors.array().map((err) => ({
      field: err.path,
      message: err.msg,
    }));

    return res.status(400).json({
      success: false,
      message: 'Validation failed',
      errors: extractedErrors,
    });
  }

  next();
};

module.exports = validate;
