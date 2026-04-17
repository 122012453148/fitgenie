const express = require('express');
const router = express.Router();
const {
  getAllUsers, getUserById, toggleUserActive,
  updateUserRole, deleteUser, getPlatformStats,
} = require('../controllers/adminController');
const { protect, authorize } = require('../middleware/authMiddleware');

// All admin routes require auth + admin role
router.use(protect, authorize('admin'));

router.get('/stats',              getPlatformStats);
router.get('/users',              getAllUsers);
router.get('/users/:id',          getUserById);
router.put('/users/:id/toggle',   toggleUserActive);
router.put('/users/:id/role',     updateUserRole);
router.delete('/users/:id',       deleteUser);

module.exports = router;
