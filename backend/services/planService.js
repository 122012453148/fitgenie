// Rule-based Logic for Base Fitness Plan

exports.getWorkoutPlan = (goal, target) => {
  let exercises = [];
  const sets = '3-4';
  const reps = '8-15';

  switch (target.toLowerCase()) {
    case 'chest':
      exercises = ['Bench Press', 'Incline Dumbbell Press', 'Push-ups', 'Chest Fly'];
      break;
    case 'belly':
    case 'core':
      exercises = ['Plank', 'Crunches', 'Mountain Climbers', 'Running'];
      break;
    case 'thigh':
    case 'legs':
    case 'thighs':
      exercises = ['Squats', 'Lunges', 'Leg Press'];
      break;
    case 'arms':
      exercises = ['Bicep Curls', 'Tricep Dips', 'Hammer Curls'];
      break;
    case 'full_body':
    default:
      exercises = ['Squats', 'Deadlifts', 'Push-ups', 'Pull-ups', 'Burpees'];
      break;
  }

  return {
    exercises,
    sets,
    reps
  };
};

exports.getDietPlan = (goal, weight) => {
  const protein = Math.round(weight * 1.8); // between 1.6 and 2
  let calories;

  if (goal === 'fat_loss') {
    calories = Math.floor(Math.random() * (2000 - 1800 + 1)) + 1800;
  } else if (goal === 'muscle_gain') {
    calories = Math.floor(Math.random() * (2800 - 2400 + 1)) + 2400;
  } else {
    calories = 2200; // maintenance
  }

  const meals = {
    breakfast: 'Oats / Idli / Eggs',
    lunch: 'Rice + Chicken / Dal',
    dinner: 'Chapati + Paneer / Chicken',
    snacks: 'Banana, Peanuts'
  };

  return {
    calories,
    protein,
    meals
  };
};

exports.getHealthMetrics = (height, weight, age, gender) => {
  // BMI = weight(kg) / height(m)²
  const heightInM = height / 100;
  const bmi = parseFloat((weight / (heightInM * heightInM)).toFixed(2));

  // BMR (Mifflin-St Jeor)
  let bmr;
  if (gender === 'male') {
    bmr = Math.round(10 * weight + 6.25 * height - 5 * age + 5);
  } else {
    bmr = Math.round(10 * weight + 6.25 * height - 5 * age - 161);
  }

  // Water intake = weight * 35 ml
  const waterIntakeMl = Math.round(weight * 35);
  const waterIntakeLiters = parseFloat((waterIntakeMl / 1000).toFixed(2));

  return {
    bmi,
    bmr,
    waterIntake: waterIntakeLiters // Returning as liters
  };
};

exports.generateBasePlan = (userData) => {
  const { goal, targetArea, height, weight, age, gender } = userData;

  const workout = this.getWorkoutPlan(goal, targetArea);
  const diet = this.getDietPlan(goal, weight);
  const metrics = this.getHealthMetrics(height, weight, age, gender);

  return {
    workout,
    diet,
    metrics
  };
};
