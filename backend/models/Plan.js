const mongoose = require('mongoose');

// ─── Exercise Sub-schema ─────────────────────────────────────────────────────
const ExerciseSchema = new mongoose.Schema({
  name:        { type: String, required: true },
  sets:        { type: Number, default: 3 },
  reps:        { type: String, default: '12-15' },  // e.g. "12-15" or "30 sec"
  rest:        { type: String, default: '60 sec' },
  description: { type: String },
  videoUrl:    { type: String },  // YouTube embed URL
  muscle:      { type: String },  // targeted muscle group
  equipment:   { type: String, default: 'No equipment' },
}, { _id: false });

// ─── Meal Sub-schema ─────────────────────────────────────────────────────────
const MealSchema = new mongoose.Schema({
  mealTime:    { type: String, enum: ['breakfast', 'mid_morning', 'lunch', 'evening_snack', 'dinner'] },
  name:        { type: String, required: true },
  ingredients: [{ type: String }],
  calories:    { type: Number },
  protein:     { type: Number },  // in grams
  carbs:       { type: Number },  // in grams
  fats:        { type: Number },  // in grams
  recipe:      { type: String },
}, { _id: false });

// ─── Workout Day Sub-schema ──────────────────────────────────────────────────
const WorkoutDaySchema = new mongoose.Schema({
  day:        { type: String }, // e.g., "Monday"
  focus:      { type: String }, // e.g., "Abs & Core"
  duration:   { type: Number }, // in minutes
  exercises:  [ExerciseSchema],
}, { _id: false });

// ─── Main Plan Schema ─────────────────────────────────────────────────────────
const PlanSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
    unique: true,
  },

  // ─── Plan Metadata ─────────────────────────────────────
  goal:        { type: String },
  targetArea:  { type: String },
  dietType:    { type: String },
  location:    { type: String },

  // ─── Calorie Summary ───────────────────────────────────
  dailyCalorieGoal:  { type: Number },
  dailyWaterGoal:    { type: Number },
  totalMealCalories: { type: Number },

  // ─── Workout Plan (7-day) ──────────────────────────────
  workoutPlan: [WorkoutDaySchema],

  // ─── Diet Plan (7-day meal plan) ───────────────────────
  dietPlan: [{
    day:   { type: String },
    meals: [MealSchema],
    totalCalories: { type: Number },
  }],

  // ─── Weekly Schedule ───────────────────────────────────
  weeklySchedule: {
    type: String,
    default: '5 days workout, 2 days rest',
  },

  generatedAt: { type: Date, default: Date.now },
  updatedAt:   { type: Date, default: Date.now },
});

module.exports = mongoose.model('Plan', PlanSchema);
