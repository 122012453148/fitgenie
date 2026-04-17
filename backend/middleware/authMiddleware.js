const jwt = require('jsonwebtoken');
const User = require('../models/User');

/**
 * Middleware: Protect routes — verify JWT token
 */
const protect = async (req, res, next) => {
  let token;

  if (req.headers.authorization && req.headers.authorization.startsWith('Bearer ')) {
    token = req.headers.authorization.split(' ')[1];
  }

  if (!token) {
    return res.status(401).json({ error: 'Not authorized. No token provided.' });
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = await User.findById(decoded.id).select('-password');

    if (!req.user) {
      return res.status(401).json({ error: 'User not found. Token invalid.' });
    }
    if (!req.user.isActive) {
      return res.status(401).json({ error: 'Account has been deactivated.' });
    }

    next();
  } catch (err) {
    return res.status(401).json({ error: 'Not authorized. Token expired or invalid.' });
  }
};

/**
 * Middleware: Restrict access to specific roles
 * Usage: authorize('admin') or authorize('admin', 'trainer')
 */
const authorize = (...roles) => {
  return (req, res, next) => {
    if (!roles.includes(req.user.role)) {
      return res.status(403).json({
        error: `Access denied. Role '${req.user.role}' is not authorized.`,
      });
    }
    next();
  };
};

/**
 * Middleware: Ensure profile is complete before accessing protected features
 */
const requireProfile = (req, res, next) => {
  if (!req.user.isProfileComplete) {
    return res.status(403).json({
      error: 'Please complete your fitness profile first.',
      redirect: '/profile-setup',
    });
  }
  next();
};

module.exports = { protect, authorize, requireProfile };
