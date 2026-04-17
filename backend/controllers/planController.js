const Plan = require('../models/Plan');
const Profile = require('../models/Profile');
const { workoutData, mealData, DAYS, REST_DAYS } = require('../data/fitnessData');
const planService = require('../services/planService');
const aiService = require('../services/aiService');

// ─── Helper: Pick random item from array ─────────────────────────────────────
const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];

// ─── Helper: Build 7-day workout plan ────────────────────────────────────────
const buildWorkoutPlan = (targetArea, location) => {
  const areaData = workoutData[targetArea] || workoutData['full_body'];
  const locationKey = location === 'gym' ? 'gym' : 'home';
  const exercises = areaData.exercises[locationKey] || areaData.exercises['home'];

  return DAYS.map((day, i) => {
    if (REST_DAYS.includes(i)) {
      return {
        day,
        focus: 'Rest & Recovery',
        duration: 0,
        exercises: [],
      };
    }
    return {
      day,
      focus: areaData.focus,
      duration: 45,
      exercises,
    };
  });
};

// ─── Helper: Build 7-day diet plan ───────────────────────────────────────────
const buildDietPlan = (dietType, calorieGoal) => {
  const diet = mealData[dietType] || mealData['veg'];
  const mealTimes = ['breakfast', 'mid_morning', 'lunch', 'evening_snack', 'dinner'];

  return DAYS.map((day) => {
    const meals = mealTimes.map((mealTime) => {
      const options = diet[mealTime];
      if (!options || !options.length) return null;
      const meal = pick(options);
      return { mealTime, ...meal };
    }).filter(Boolean);

    const totalCalories = meals.reduce((sum, m) => sum + (m.calories || 0), 0);

    return { day, meals, totalCalories };
  });
};

/**
 * @route   POST /api/plan/generate
 * @desc    Generate personalized workout + diet plan using hybrid system
 * @access  Private (profile required)
 */
exports.generatePlan = async (req, res) => {
  try {
    const profile = await Profile.findOne({ user: req.user._id });
    if (!profile) {
      return res.status(404).json({ error: 'Profile not found. Create your profile first.' });
    }

    // Step 1: Generate base plan using rule-based logic
    const basePlan = planService.generateBasePlan(profile);

    // Step 2: Enhance with AI
    let finalPlan = await aiService.enhancePlanWithAI(profile, basePlan);

    // Fallback if AI fails
    if (!finalPlan) {
      finalPlan = {
        workoutPlan: `Base workout for ${profile.targetArea}: ${basePlan.workout.exercises.join(', ')} (${basePlan.workout.sets} sets of ${basePlan.workout.reps})`,
        dietPlan: `Base diet: Breakfast: ${basePlan.diet.meals.breakfast}, Lunch: ${basePlan.diet.meals.lunch}, Dinner: ${basePlan.diet.meals.dinner}, Snacks: ${basePlan.diet.meals.snacks}`,
        calories: basePlan.diet.calories,
        protein: basePlan.diet.protein,
        waterIntake: basePlan.metrics.waterIntake,
        tips: "Stay consistent and you will see results!"
      };
    }

    // Return the response immediately (not saving to DB to strictly follow the prompt's response structure)
    res.json(finalPlan);
  } catch (err) {
    console.error('Plan Generation Error:', err);
    res.status(500).json({ error: 'Error generating plan.' });
  }
};

/**
 * @route   GET /api/plan
 * @desc    Get user's current plan
 * @access  Private
 */
exports.getPlan = async (req, res) => {
  try {
    const plan = await Plan.findOne({ user: req.user._id });
    if (!plan) {
      return res.status(404).json({ error: 'No plan found. Please generate one first.' });
    }
    res.json({ plan });
  } catch (err) {
    res.status(500).json({ error: 'Server error.' });
  }
};

/**
 * @route   GET /api/plan/today
 * @desc    Get today's workout and meals
 * @access  Private
 */
exports.getTodayPlan = async (req, res) => {
  try {
    const plan = await Plan.findOne({ user: req.user._id });
    if (!plan) return res.status(404).json({ error: 'No plan found.' });

    const dayName = DAYS[new Date().getDay() === 0 ? 6 : new Date().getDay() - 1];
    const todayWorkout = plan.workoutPlan.find((w) => w.day === dayName);
    const todayDiet    = plan.dietPlan.find((d) => d.day === dayName);

    res.json({
      day: dayName,
      workout: todayWorkout || null,
      diet:    todayDiet    || null,
      dailyCalorieGoal: plan.dailyCalorieGoal,
      dailyWaterGoal:   plan.dailyWaterGoal,
    });
  } catch (err) {
    res.status(500).json({ error: 'Server error.' });
  }
};
