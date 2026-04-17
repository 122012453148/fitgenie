const Profile = require('../models/Profile');
const User = require('../models/User');

/**
 * @route   POST /api/profile
 * @desc    Create or update fitness profile
 * @access  Private
 */
exports.createOrUpdateProfile = async (req, res) => {
  try {
    const {
      age, gender, height, weight,
      activityLevel, goal, targetArea,
      dietType, workoutLocation,
      allergies, healthConditions,
    } = req.body;

    const profileData = {
      user: req.user._id,
      age, gender, height, weight,
      activityLevel, goal, targetArea,
      dietType: dietType || 'veg',
      workoutLocation: workoutLocation || 'both',
      allergies: allergies || [],
      healthConditions: healthConditions || [],
    };

    let profile = await Profile.findOne({ user: req.user._id });

    if (profile) {
      // Update existing profile
      Object.assign(profile, profileData);
      await profile.save(); // triggers pre-save hook (BMI, BMR, TDEE calc)
    } else {
      // Create new profile
      profile = new Profile(profileData);
      await profile.save();
    }

    // Mark profile as complete on the User document
    await User.findByIdAndUpdate(req.user._id, { isProfileComplete: true });

    res.status(200).json({
      message: 'Profile saved successfully! 🎯',
      profile,
    });
  } catch (err) {
    console.error('Profile Error:', err);
    res.status(500).json({ error: err.message || 'Server error saving profile.' });
  }
};

/**
 * @route   GET /api/profile
 * @desc    Get logged-in user's profile
 * @access  Private
 */
exports.getProfile = async (req, res) => {
  try {
    const profile = await Profile.findOne({ user: req.user._id });
    if (!profile) {
      return res.status(404).json({ error: 'Profile not found. Please create one.' });
    }
    res.json({ profile });
  } catch (err) {
    res.status(500).json({ error: 'Server error.' });
  }
};

/**
 * @route   GET /api/profile/metrics
 * @desc    Get calculated fitness metrics (BMI, BMR, TDEE, goals)
 * @access  Private
 */
exports.getMetrics = async (req, res) => {
  try {
    const profile = await Profile.findOne({ user: req.user._id });
    if (!profile) return res.status(404).json({ error: 'Profile not found.' });

    const bmiCategory =
      profile.bmi < 18.5 ? 'Underweight' :
      profile.bmi < 25   ? 'Normal weight' :
      profile.bmi < 30   ? 'Overweight' : 'Obese';

    res.json({
      metrics: {
        bmi:              profile.bmi,
        bmiCategory,
        bmr:              profile.bmr,
        tdee:             profile.tdee,
        dailyCalorieGoal: profile.dailyCalorieGoal,
        dailyWaterGoal:   profile.dailyWaterGoal,
        goal:             profile.goal,
        targetArea:       profile.targetArea,
      },
    });
  } catch (err) {
    res.status(500).json({ error: 'Server error.' });
  }
};
