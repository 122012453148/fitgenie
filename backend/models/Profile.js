const mongoose = require('mongoose');

const ProfileSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
    unique: true,
  },

  // ─── Basic Info ──────────────────────────────────────────────
  age: {
    type: Number,
    required: [true, 'Age is required'],
    min: [10, 'Age must be at least 10'],
    max: [100, 'Age cannot exceed 100'],
  },
  gender: {
    type: String,
    required: [true, 'Gender is required'],
    enum: ['male', 'female', 'other'],
  },
  height: {
    type: Number, // in cm
    required: [true, 'Height is required'],
    min: [100, 'Height must be at least 100cm'],
    max: [250, 'Height cannot exceed 250cm'],
  },
  weight: {
    type: Number, // in kg
    required: [true, 'Weight is required'],
    min: [20, 'Weight must be at least 20kg'],
    max: [300, 'Weight cannot exceed 300kg'],
  },

  // ─── Fitness Goals ────────────────────────────────────────────
  activityLevel: {
    type: String,
    required: true,
    enum: ['sedentary', 'lightly_active', 'moderately_active', 'very_active', 'extra_active'],
  },
  goal: {
    type: String,
    required: true,
    enum: ['fat_loss', 'muscle_gain', 'maintenance'],
  },
  targetArea: {
    type: String,
    required: true,
    enum: ['belly', 'thighs', 'chest', 'arms', 'full_body', 'back', 'shoulders'],
  },
  dietType: {
    type: String,
    required: true,
    enum: ['veg', 'non_veg', 'vegan'],
    default: 'veg',
  },
  workoutLocation: {
    type: String,
    enum: ['home', 'gym', 'both'],
    default: 'both',
  },

  // ─── Calculated Metrics ──────────────────────────────────────
  bmi: { type: Number },
  bmr: { type: Number },
  tdee: { type: Number },  // Total Daily Energy Expenditure
  dailyCalorieGoal: { type: Number },
  dailyWaterGoal: { type: Number }, // in liters

  // ─── Medical / Extra Info ─────────────────────────────────────
  allergies: [{ type: String }],
  healthConditions: [{ type: String }],

  updatedAt: { type: Date, default: Date.now },
  createdAt: { type: Date, default: Date.now },
});

// ─── Auto-calculate BMI, BMR, TDEE, Calorie Goal before save ────────────────
ProfileSchema.pre('save', function (next) {
  // BMI = weight(kg) / height(m)²
  const heightInM = this.height / 100;
  this.bmi = parseFloat((this.weight / (heightInM * heightInM)).toFixed(2));

  // BMR using Mifflin-St Jeor Equation
  if (this.gender === 'male') {
    this.bmr = Math.round(10 * this.weight + 6.25 * this.height - 5 * this.age + 5);
  } else {
    this.bmr = Math.round(10 * this.weight + 6.25 * this.height - 5 * this.age - 161);
  }

  // Activity multipliers
  const activityMultipliers = {
    sedentary:         1.2,
    lightly_active:    1.375,
    moderately_active: 1.55,
    very_active:       1.725,
    extra_active:      1.9,
  };
  this.tdee = Math.round(this.bmr * activityMultipliers[this.activityLevel]);

  // Calorie goal based on fitness goal
  if (this.goal === 'fat_loss')    this.dailyCalorieGoal = this.tdee - 500;
  else if (this.goal === 'muscle_gain') this.dailyCalorieGoal = this.tdee + 300;
  else                             this.dailyCalorieGoal = this.tdee;

  // Water intake: 35ml per kg body weight
  this.dailyWaterGoal = parseFloat((this.weight * 0.035).toFixed(2));

  this.updatedAt = Date.now();
  next();
});

module.exports = mongoose.model('Profile', ProfileSchema);
