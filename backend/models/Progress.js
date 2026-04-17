const mongoose = require('mongoose');

const ProgressSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  },
  date: {
    type: Date,
    default: Date.now,
  },
  weight:         { type: Number }, // kg
  caloriesEaten:  { type: Number },
  caloriesBurned: { type: Number },
  steps:          { type: Number },
  waterConsumed:  { type: Number }, // liters
  workoutDone:    { type: Boolean, default: false },
  workoutDuration:{ type: Number }, // minutes
  mood: {
    type: String,
    enum: ['great', 'good', 'okay', 'tired', 'bad'],
    default: 'good',
  },
  notes: { type: String, maxlength: 500 },
}, { timestamps: true });

// Prevent duplicate entries per day per user
ProgressSchema.index({ user: 1, date: 1 }, { unique: false });

module.exports = mongoose.model('Progress', ProgressSchema);
