const User = require('../models/User');
const Profile = require('../models/Profile');
const Progress = require('../models/Progress');
const Plan = require('../models/Plan');

/**
 * @route   GET /api/admin/users
 * @desc    Get all users with pagination
 * @access  Admin
 */
exports.getAllUsers = async (req, res) => {
  try {
    const page  = parseInt(req.query.page)  || 1;
    const limit = parseInt(req.query.limit) || 20;
    const skip  = (page - 1) * limit;

    const users = await User.find()
      .select('-password')
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit);

    const total = await User.countDocuments();

    res.json({
      users,
      pagination: { page, limit, total, pages: Math.ceil(total / limit) },
    });
  } catch (err) {
    res.status(500).json({ error: 'Server error.' });
  }
};

/**
 * @route   GET /api/admin/users/:id
 * @desc    Get single user with profile
 * @access  Admin
 */
exports.getUserById = async (req, res) => {
  try {
    const user    = await User.findById(req.params.id).select('-password');
    const profile = await Profile.findOne({ user: req.params.id });
    const plan    = await Plan.findOne({ user: req.params.id });

    if (!user) return res.status(404).json({ error: 'User not found.' });
    res.json({ user, profile, plan });
  } catch (err) {
    res.status(500).json({ error: 'Server error.' });
  }
};

/**
 * @route   PUT /api/admin/users/:id/toggle-active
 * @desc    Activate or deactivate a user account
 * @access  Admin
 */
exports.toggleUserActive = async (req, res) => {
  try {
    const user = await User.findById(req.params.id);
    if (!user) return res.status(404).json({ error: 'User not found.' });

    user.isActive = !user.isActive;
    await user.save();

    res.json({
      message: `User account ${user.isActive ? 'activated' : 'deactivated'}.`,
      isActive: user.isActive,
    });
  } catch (err) {
    res.status(500).json({ error: 'Server error.' });
  }
};

/**
 * @route   PUT /api/admin/users/:id/role
 * @desc    Update user role
 * @access  Admin
 */
exports.updateUserRole = async (req, res) => {
  try {
    const { role } = req.body;
    if (!['user', 'admin', 'trainer'].includes(role)) {
      return res.status(400).json({ error: 'Invalid role.' });
    }

    const user = await User.findByIdAndUpdate(
      req.params.id,
      { role },
      { new: true }
    ).select('-password');

    res.json({ message: `Role updated to ${role}.`, user });
  } catch (err) {
    res.status(500).json({ error: 'Server error.' });
  }
};

/**
 * @route   DELETE /api/admin/users/:id
 * @desc    Delete a user and all their data
 * @access  Admin
 */
exports.deleteUser = async (req, res) => {
  try {
    const userId = req.params.id;
    await User.findByIdAndDelete(userId);
    await Profile.findOneAndDelete({ user: userId });
    await Plan.findOneAndDelete({ user: userId });
    await Progress.deleteMany({ user: userId });

    res.json({ message: 'User and all associated data deleted.' });
  } catch (err) {
    res.status(500).json({ error: 'Server error.' });
  }
};

/**
 * @route   GET /api/admin/stats
 * @desc    Get platform-wide statistics
 * @access  Admin
 */
exports.getPlatformStats = async (req, res) => {
  try {
    const totalUsers       = await User.countDocuments();
    const activeUsers      = await User.countDocuments({ isActive: true });
    const profilesComplete = await User.countDocuments({ isProfileComplete: true });
    const totalPlans       = await Plan.countDocuments();
    const totalLogs        = await Progress.countDocuments();

    // New users in last 7 days
    const sevenDaysAgo = new Date();
    sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7);
    const newUsersThisWeek = await User.countDocuments({ createdAt: { $gte: sevenDaysAgo } });

    // Goal distribution
    const goalDist = await Profile.aggregate([
      { $group: { _id: '$goal', count: { $sum: 1 } } },
    ]);

    res.json({
      stats: {
        totalUsers,
        activeUsers,
        profilesComplete,
        totalPlans,
        totalLogs,
        newUsersThisWeek,
        goalDistribution: goalDist,
      },
    });
  } catch (err) {
    res.status(500).json({ error: 'Server error.' });
  }
};
