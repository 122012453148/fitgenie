const Progress = require('../models/Progress');
const Profile = require('../models/Profile');

/**
 * @route   POST /api/progress
 * @desc    Log daily progress
 * @access  Private
 */
exports.logProgress = async (req, res) => {
  try {
    const {
      weight, caloriesEaten, caloriesBurned,
      steps, waterConsumed, workoutDone,
      workoutDuration, mood, notes,
    } = req.body;

    const entry = await Progress.create({
      user: req.user._id,
      weight, caloriesEaten, caloriesBurned,
      steps, waterConsumed, workoutDone,
      workoutDuration, mood, notes,
    });

    res.status(201).json({ message: 'Progress logged! Keep it up 💪', entry });
  } catch (err) {
    console.error('Progress Log Error:', err);
    res.status(500).json({ error: 'Error logging progress.' });
  }
};

/**
 * @route   GET /api/progress
 * @desc    Get all progress logs for authenticated user
 * @access  Private
 */
exports.getProgress = async (req, res) => {
  try {
    const { limit = 30 } = req.query;
    const logs = await Progress.find({ user: req.user._id })
      .sort({ date: -1 })
      .limit(Number(limit));

    res.json({ logs });
  } catch (err) {
    res.status(500).json({ error: 'Server error.' });
  }
};

/**
 * @route   GET /api/progress/weekly
 * @desc    Get last 7 days of progress for chart data
 * @access  Private
 */
exports.getWeeklyProgress = async (req, res) => {
  try {
    const sevenDaysAgo = new Date();
    sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7);

    const logs = await Progress.find({
      user: req.user._id,
      createdAt: { $gte: sevenDaysAgo },
    }).sort({ createdAt: 1 });

    // Build chart-ready data
    const chartData = {
      labels:         logs.map((l) => new Date(l.createdAt).toLocaleDateString('en-IN', { weekday: 'short' })),
      weight:         logs.map((l) => l.weight || 0),
      caloriesEaten:  logs.map((l) => l.caloriesEaten || 0),
      caloriesBurned: logs.map((l) => l.caloriesBurned || 0),
      steps:          logs.map((l) => l.steps || 0),
      waterConsumed:  logs.map((l) => l.waterConsumed || 0),
    };

    res.json({ chartData, logs });
  } catch (err) {
    res.status(500).json({ error: 'Server error.' });
  }
};

/**
 * @route   GET /api/progress/stats
 * @desc    Get summary stats (avg weight, total calories burned, etc.)
 * @access  Private
 */
exports.getStats = async (req, res) => {
  try {
    const logs = await Progress.find({ user: req.user._id });

    if (!logs.length) {
      return res.json({ stats: null, message: 'No progress data yet.' });
    }

    const profile = await Profile.findOne({ user: req.user._id });
    const startWeight = profile?.weight || 0;
    const latestWeight = logs[logs.length - 1]?.weight || startWeight;

    const totalDays         = logs.length;
    const workoutDays       = logs.filter((l) => l.workoutDone).length;
    const avgCaloriesEaten  = Math.round(logs.reduce((s, l) => s + (l.caloriesEaten || 0), 0) / totalDays);
    const avgCaloriesBurned = Math.round(logs.reduce((s, l) => s + (l.caloriesBurned || 0), 0) / totalDays);
    const totalSteps        = logs.reduce((s, l) => s + (l.steps || 0), 0);
    const weightChange      = parseFloat((latestWeight - startWeight).toFixed(2));

    res.json({
      stats: {
        totalDays,
        workoutDays,
        avgCaloriesEaten,
        avgCaloriesBurned,
        totalSteps,
        startWeight,
        latestWeight,
        weightChange,
        weightChangeLabel: weightChange < 0 ? `Lost ${Math.abs(weightChange)} kg` : `Gained ${weightChange} kg`,
      },
    });
  } catch (err) {
    res.status(500).json({ error: 'Server error.' });
  }
};

/**
 * @route   DELETE /api/progress/:id
 * @desc    Delete a progress log entry
 * @access  Private
 */
exports.deleteProgress = async (req, res) => {
  try {
    const log = await Progress.findOne({ _id: req.params.id, user: req.user._id });
    if (!log) return res.status(404).json({ error: 'Log not found.' });

    await log.deleteOne();
    res.json({ message: 'Progress log deleted.' });
  } catch (err) {
    res.status(500).json({ error: 'Server error.' });
  }
};
