/**
 * Role-based authorization middleware.
 * Must be used AFTER the protect middleware.
 * @param {...string} roles - Allowed roles (e.g., 'admin', 'seller')
 * @returns {import('express').RequestHandler}
 */
const authorize = (...roles) => {
  return (req, res, next) => {
    if (!roles.includes(req.user.role)) {
      return res.status(403).json({
        success: false,
        message: `Role '${req.user.role}' is not authorized to access this route`
      });
    }
    next();
  };
};

module.exports = { authorize };
