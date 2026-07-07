/**
 * Async Handler
 * Wraps async route handlers to automatically catch errors
 * and forward them to Express error-handling middleware.
 *
 * @param {Function} fn - Async function (req, res, next) => {}
 * @returns {Function} Express middleware
 */
const asyncHandler = (fn) => (req, res, next) => {
  Promise.resolve(fn(req, res, next)).catch(next);
};

module.exports = asyncHandler;
