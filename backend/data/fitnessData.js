/**
 * FitGenie - Workout & Diet Data Library
 * All exercise and meal data used by the plan generator
 */

// ─── WORKOUT DATABASE ─────────────────────────────────────────────────────────
const workoutData = {
  belly: {
    focus: 'Abs & Core',
    exercises: {
      home: [
        { name: 'Crunches',          sets: 3, reps: '20',     rest: '45 sec', muscle: 'Upper Abs',   equipment: 'None' },
        { name: 'Bicycle Crunches',  sets: 3, reps: '20',     rest: '45 sec', muscle: 'Obliques',    equipment: 'None' },
        { name: 'Plank',             sets: 3, reps: '45 sec', rest: '60 sec', muscle: 'Core',        equipment: 'None' },
        { name: 'Leg Raises',        sets: 3, reps: '15',     rest: '45 sec', muscle: 'Lower Abs',   equipment: 'None' },
        { name: 'Mountain Climbers', sets: 3, reps: '30 sec', rest: '45 sec', muscle: 'Core/Cardio', equipment: 'None' },
        { name: 'Russian Twists',    sets: 3, reps: '20',     rest: '45 sec', muscle: 'Obliques',    equipment: 'None' },
        { name: 'Jumping Jacks',     sets: 3, reps: '40',     rest: '30 sec', muscle: 'Full Body',   equipment: 'None' },
      ],
      gym: [
        { name: 'Cable Crunches',    sets: 4, reps: '15',     rest: '60 sec', muscle: 'Upper Abs',   equipment: 'Cable Machine' },
        { name: 'Decline Sit-ups',   sets: 3, reps: '20',     rest: '45 sec', muscle: 'Abs',         equipment: 'Decline Bench' },
        { name: 'Ab Wheel Rollout',  sets: 3, reps: '12',     rest: '60 sec', muscle: 'Core',        equipment: 'Ab Wheel' },
        { name: 'Hanging Leg Raise', sets: 3, reps: '12',     rest: '60 sec', muscle: 'Lower Abs',   equipment: 'Pull-up Bar' },
        { name: 'Treadmill Run',     sets: 1, reps: '20 min', rest: '—',      muscle: 'Cardio',      equipment: 'Treadmill' },
      ],
    },
  },
  thighs: {
    focus: 'Legs & Glutes',
    exercises: {
      home: [
        { name: 'Squats',           sets: 4, reps: '20',     rest: '60 sec', muscle: 'Quads/Glutes', equipment: 'None' },
        { name: 'Lunges',           sets: 3, reps: '15/leg', rest: '60 sec', muscle: 'Quads/Glutes', equipment: 'None' },
        { name: 'Sumo Squats',      sets: 3, reps: '20',     rest: '45 sec', muscle: 'Inner Thigh',  equipment: 'None' },
        { name: 'Glute Bridges',    sets: 3, reps: '20',     rest: '45 sec', muscle: 'Glutes',       equipment: 'None' },
        { name: 'Wall Sit',         sets: 3, reps: '45 sec', rest: '60 sec', muscle: 'Quads',        equipment: 'None' },
        { name: 'Step-ups',         sets: 3, reps: '15/leg', rest: '60 sec', muscle: 'Quads/Glutes', equipment: 'Chair/Step' },
      ],
      gym: [
        { name: 'Barbell Squat',    sets: 4, reps: '12',     rest: '90 sec', muscle: 'Quads/Glutes', equipment: 'Barbell' },
        { name: 'Leg Press',        sets: 4, reps: '15',     rest: '90 sec', muscle: 'Quads',        equipment: 'Leg Press Machine' },
        { name: 'Leg Curl',         sets: 3, reps: '12',     rest: '60 sec', muscle: 'Hamstrings',   equipment: 'Leg Curl Machine' },
        { name: 'Leg Extension',    sets: 3, reps: '15',     rest: '60 sec', muscle: 'Quads',        equipment: 'Leg Extension Machine' },
        { name: 'Hip Abductor',     sets: 3, reps: '15',     rest: '60 sec', muscle: 'Inner Thigh',  equipment: 'Hip Machine' },
      ],
    },
  },
  chest: {
    focus: 'Chest & Push',
    exercises: {
      home: [
        { name: 'Push-ups',         sets: 4, reps: '20',     rest: '60 sec', muscle: 'Chest',        equipment: 'None' },
        { name: 'Wide Push-ups',    sets: 3, reps: '15',     rest: '60 sec', muscle: 'Outer Chest',  equipment: 'None' },
        { name: 'Diamond Push-ups', sets: 3, reps: '12',     rest: '60 sec', muscle: 'Inner Chest',  equipment: 'None' },
        { name: 'Decline Push-ups', sets: 3, reps: '15',     rest: '60 sec', muscle: 'Upper Chest',  equipment: 'Chair' },
        { name: 'Chair Dips',       sets: 3, reps: '15',     rest: '60 sec', muscle: 'Triceps',      equipment: 'Chair' },
      ],
      gym: [
        { name: 'Bench Press',      sets: 4, reps: '10',     rest: '90 sec', muscle: 'Chest',        equipment: 'Barbell + Bench' },
        { name: 'Incline Press',    sets: 3, reps: '12',     rest: '90 sec', muscle: 'Upper Chest',  equipment: 'Incline Bench' },
        { name: 'Cable Fly',        sets: 3, reps: '15',     rest: '60 sec', muscle: 'Chest',        equipment: 'Cable Machine' },
        { name: 'Pec Deck',         sets: 3, reps: '15',     rest: '60 sec', muscle: 'Inner Chest',  equipment: 'Pec Deck Machine' },
        { name: 'Tricep Pushdown',  sets: 3, reps: '15',     rest: '60 sec', muscle: 'Triceps',      equipment: 'Cable Machine' },
      ],
    },
  },
  arms: {
    focus: 'Biceps & Triceps',
    exercises: {
      home: [
        { name: 'Push-ups',           sets: 3, reps: '20',     rest: '60 sec', muscle: 'Triceps/Chest', equipment: 'None' },
        { name: 'Diamond Push-ups',   sets: 3, reps: '15',     rest: '60 sec', muscle: 'Triceps',       equipment: 'None' },
        { name: 'Doorframe Curls',    sets: 3, reps: '15',     rest: '60 sec', muscle: 'Biceps',        equipment: 'Doorframe' },
        { name: 'Tricep Dips',        sets: 3, reps: '15',     rest: '60 sec', muscle: 'Triceps',       equipment: 'Chair' },
        { name: 'Isometric Curl',     sets: 3, reps: '30 sec', rest: '45 sec', muscle: 'Biceps',        equipment: 'None' },
      ],
      gym: [
        { name: 'Barbell Curl',       sets: 4, reps: '12',     rest: '60 sec', muscle: 'Biceps',        equipment: 'Barbell' },
        { name: 'Hammer Curl',        sets: 3, reps: '12',     rest: '60 sec', muscle: 'Biceps/Brachii',equipment: 'Dumbbells' },
        { name: 'Skull Crushers',     sets: 3, reps: '12',     rest: '60 sec', muscle: 'Triceps',       equipment: 'EZ Bar' },
        { name: 'Tricep Pushdown',    sets: 3, reps: '15',     rest: '60 sec', muscle: 'Triceps',       equipment: 'Cable Machine' },
        { name: 'Concentration Curl', sets: 3, reps: '12',     rest: '60 sec', muscle: 'Biceps',        equipment: 'Dumbbell' },
      ],
    },
  },
  full_body: {
    focus: 'Full Body',
    exercises: {
      home: [
        { name: 'Burpees',           sets: 3, reps: '15',     rest: '60 sec', muscle: 'Full Body',    equipment: 'None' },
        { name: 'Jump Squats',       sets: 3, reps: '20',     rest: '60 sec', muscle: 'Legs/Glutes',  equipment: 'None' },
        { name: 'Push-ups',          sets: 3, reps: '20',     rest: '60 sec', muscle: 'Chest/Arms',   equipment: 'None' },
        { name: 'Mountain Climbers', sets: 3, reps: '30 sec', rest: '45 sec', muscle: 'Core/Cardio',  equipment: 'None' },
        { name: 'Plank',             sets: 3, reps: '45 sec', rest: '60 sec', muscle: 'Core',         equipment: 'None' },
        { name: 'Lunges',            sets: 3, reps: '15/leg', rest: '60 sec', muscle: 'Legs',         equipment: 'None' },
      ],
      gym: [
        { name: 'Deadlift',          sets: 4, reps: '8',      rest: '2 min',  muscle: 'Full Body',    equipment: 'Barbell' },
        { name: 'Squat',             sets: 4, reps: '10',     rest: '90 sec', muscle: 'Legs',         equipment: 'Barbell' },
        { name: 'Bench Press',       sets: 3, reps: '10',     rest: '90 sec', muscle: 'Chest',        equipment: 'Barbell' },
        { name: 'Pull-ups',          sets: 3, reps: '8',      rest: '60 sec', muscle: 'Back/Biceps',  equipment: 'Pull-up Bar' },
        { name: 'Overhead Press',    sets: 3, reps: '10',     rest: '90 sec', muscle: 'Shoulders',    equipment: 'Barbell' },
      ],
    },
  },
  back: {
    focus: 'Back & Posture',
    exercises: {
      home: [
        { name: 'Superman Hold',     sets: 3, reps: '15',     rest: '45 sec', muscle: 'Lower Back',  equipment: 'None' },
        { name: 'Reverse Snow Angel',sets: 3, reps: '15',     rest: '45 sec', muscle: 'Upper Back',  equipment: 'None' },
        { name: 'Bird Dog',          sets: 3, reps: '12/side',rest: '45 sec', muscle: 'Core/Back',   equipment: 'None' },
        { name: 'Glute Bridge',      sets: 3, reps: '20',     rest: '45 sec', muscle: 'Lower Back',  equipment: 'None' },
      ],
      gym: [
        { name: 'Lat Pulldown',      sets: 4, reps: '12',     rest: '60 sec', muscle: 'Lats',        equipment: 'Cable Machine' },
        { name: 'Seated Row',        sets: 3, reps: '12',     rest: '60 sec', muscle: 'Mid Back',    equipment: 'Cable Machine' },
        { name: 'Bent Over Row',     sets: 4, reps: '10',     rest: '90 sec', muscle: 'Full Back',   equipment: 'Barbell' },
        { name: 'Hyperextensions',   sets: 3, reps: '15',     rest: '60 sec', muscle: 'Lower Back',  equipment: 'Back Extension Bench' },
      ],
    },
  },
  shoulders: {
    focus: 'Shoulders & Traps',
    exercises: {
      home: [
        { name: 'Pike Push-ups',     sets: 3, reps: '12',     rest: '60 sec', muscle: 'Shoulders',   equipment: 'None' },
        { name: 'Arm Circles',       sets: 3, reps: '30 sec', rest: '30 sec', muscle: 'Shoulders',   equipment: 'None' },
        { name: 'Wall Handstand',    sets: 3, reps: '20 sec', rest: '60 sec', muscle: 'Shoulders',   equipment: 'Wall' },
      ],
      gym: [
        { name: 'Overhead Press',    sets: 4, reps: '10',     rest: '90 sec', muscle: 'Front Delt',  equipment: 'Barbell' },
        { name: 'Lateral Raises',    sets: 3, reps: '15',     rest: '60 sec', muscle: 'Side Delt',   equipment: 'Dumbbells' },
        { name: 'Front Raises',      sets: 3, reps: '15',     rest: '60 sec', muscle: 'Front Delt',  equipment: 'Dumbbells' },
        { name: 'Face Pulls',        sets: 3, reps: '15',     rest: '60 sec', muscle: 'Rear Delt',   equipment: 'Cable Machine' },
        { name: 'Shrugs',            sets: 3, reps: '15',     rest: '60 sec', muscle: 'Traps',       equipment: 'Dumbbells' },
      ],
    },
  },
};

// ─── DIET DATABASE ────────────────────────────────────────────────────────────
const mealData = {
  veg: {
    breakfast: [
      { name: 'Masala Oats with Vegetables',    calories: 280, protein: 9,  carbs: 45, fats: 6,  ingredients: ['Oats', 'Mixed Veggies', 'Spices', 'Milk'] },
      { name: 'Idli with Sambar (3 pcs)',        calories: 240, protein: 8,  carbs: 48, fats: 3,  ingredients: ['Rice', 'Urad Dal', 'Sambar Vegetables'] },
      { name: 'Poha with Peanuts',               calories: 300, protein: 8,  carbs: 52, fats: 8,  ingredients: ['Flattened Rice', 'Peanuts', 'Onion', 'Spices'] },
      { name: 'Moong Dal Cheela (2 pcs)',         calories: 250, protein: 12, carbs: 38, fats: 5,  ingredients: ['Moong Dal', 'Vegetables', 'Spices'] },
      { name: 'Vegetable Upma',                  calories: 230, protein: 6,  carbs: 40, fats: 7,  ingredients: ['Semolina', 'Mixed Veggies', 'Mustard Seeds'] },
      { name: 'Paneer Paratha (2 pcs)',           calories: 420, protein: 16, carbs: 55, fats: 14, ingredients: ['Wheat Flour', 'Paneer', 'Spices', 'Ghee'] },
    ],
    mid_morning: [
      { name: 'Mixed Fruit Bowl',               calories: 150, protein: 2,  carbs: 35, fats: 1,  ingredients: ['Apple', 'Banana', 'Pomegranate', 'Orange'] },
      { name: 'Sprouts Chaat',                  calories: 160, protein: 10, carbs: 25, fats: 2,  ingredients: ['Mixed Sprouts', 'Lemon', 'Chaat Masala'] },
      { name: 'Greek Yogurt with Honey',        calories: 180, protein: 14, carbs: 22, fats: 4,  ingredients: ['Greek Yogurt', 'Honey', 'Almonds'] },
      { name: 'Roasted Makhana (Foxnuts)',       calories: 120, protein: 4,  carbs: 20, fats: 2,  ingredients: ['Foxnuts', 'Ghee', 'Salt'] },
    ],
    lunch: [
      { name: 'Dal Rice + Sabzi + Salad',        calories: 480, protein: 18, carbs: 75, fats: 10, ingredients: ['Toor Dal', 'Rice', 'Mixed Vegetables', 'Salad'] },
      { name: 'Rajma Chawal',                    calories: 520, protein: 20, carbs: 80, fats: 9,  ingredients: ['Rajma', 'Rice', 'Spices', 'Onion Gravy'] },
      { name: 'Palak Paneer + 2 Chapati',        calories: 460, protein: 22, carbs: 52, fats: 16, ingredients: ['Spinach', 'Paneer', 'Wheat Chapati'] },
      { name: 'Chana Masala + Rice',             calories: 490, protein: 19, carbs: 78, fats: 8,  ingredients: ['Chickpeas', 'Rice', 'Tomato Gravy', 'Spices'] },
      { name: 'Vegetable Biryani',               calories: 510, protein: 12, carbs: 85, fats: 12, ingredients: ['Basmati Rice', 'Mixed Veggies', 'Spices', 'Ghee'] },
    ],
    evening_snack: [
      { name: 'Roasted Chana + Green Tea',       calories: 130, protein: 7,  carbs: 20, fats: 3,  ingredients: ['Roasted Chickpeas', 'Green Tea'] },
      { name: 'Banana Peanut Butter Shake',      calories: 280, protein: 10, carbs: 38, fats: 10, ingredients: ['Banana', 'Peanut Butter', 'Milk'] },
      { name: 'Vegetable Sandwich',              calories: 220, protein: 8,  carbs: 35, fats: 5,  ingredients: ['Brown Bread', 'Cucumber', 'Tomato', 'Paneer'] },
      { name: 'Coconut Water + Nuts',            calories: 160, protein: 4,  carbs: 22, fats: 8,  ingredients: ['Coconut Water', 'Almonds', 'Walnuts'] },
    ],
    dinner: [
      { name: '2 Chapati + Dal + Sabzi',         calories: 380, protein: 15, carbs: 58, fats: 8,  ingredients: ['Wheat Chapati', 'Moong Dal', 'Seasonal Vegetable'] },
      { name: 'Vegetable Khichdi',               calories: 360, protein: 14, carbs: 60, fats: 8,  ingredients: ['Rice', 'Moong Dal', 'Vegetables', 'Ghee'] },
      { name: 'Paneer Tikka + Chapati',          calories: 420, protein: 24, carbs: 45, fats: 15, ingredients: ['Paneer', 'Capsicum', 'Wheat Chapati', 'Spices'] },
      { name: 'Oats Khichdi',                    calories: 300, protein: 12, carbs: 48, fats: 7,  ingredients: ['Oats', 'Moong Dal', 'Vegetables', 'Spices'] },
    ],
  },
  non_veg: {
    breakfast: [
      { name: 'Egg Bhurji (3 eggs) + Toast',    calories: 380, protein: 22, carbs: 32, fats: 16, ingredients: ['Eggs', 'Brown Bread', 'Onion', 'Spices'] },
      { name: 'Boiled Egg + Oats',               calories: 320, protein: 20, carbs: 40, fats: 8,  ingredients: ['Eggs', 'Oats', 'Milk'] },
      { name: 'Chicken Poha',                    calories: 350, protein: 25, carbs: 42, fats: 8,  ingredients: ['Flattened Rice', 'Chicken', 'Spices'] },
      { name: 'Egg Paratha (2 pcs)',              calories: 440, protein: 20, carbs: 52, fats: 16, ingredients: ['Wheat Flour', 'Eggs', 'Onion', 'Spices'] },
    ],
    mid_morning: [
      { name: 'Boiled Eggs (2) + Fruit',         calories: 210, protein: 14, carbs: 20, fats: 10, ingredients: ['Eggs', 'Apple or Banana'] },
      { name: 'Chicken Tikka Skewers',           calories: 180, protein: 22, carbs: 4,  fats: 8,  ingredients: ['Chicken', 'Spices', 'Lemon'] },
      { name: 'Greek Yogurt + Nuts',             calories: 190, protein: 14, carbs: 18, fats: 8,  ingredients: ['Greek Yogurt', 'Mixed Nuts'] },
    ],
    lunch: [
      { name: 'Chicken Curry + Rice + Salad',    calories: 560, protein: 38, carbs: 62, fats: 14, ingredients: ['Chicken', 'Rice', 'Onion Tomato Gravy', 'Salad'] },
      { name: 'Egg Curry + 2 Chapati',           calories: 480, protein: 28, carbs: 52, fats: 16, ingredients: ['Eggs', 'Wheat Chapati', 'Gravy'] },
      { name: 'Fish Curry + Rice',               calories: 520, protein: 36, carbs: 60, fats: 12, ingredients: ['Fish', 'Rice', 'Coconut Gravy', 'Spices'] },
      { name: 'Mutton Roti + Dal',               calories: 620, protein: 42, carbs: 58, fats: 20, ingredients: ['Mutton', 'Wheat Roti', 'Dal'] },
    ],
    evening_snack: [
      { name: 'Chicken Sandwich',                calories: 280, protein: 22, carbs: 28, fats: 7,  ingredients: ['Brown Bread', 'Grilled Chicken', 'Veggies'] },
      { name: 'Boiled Eggs + Green Tea',         calories: 160, protein: 12, carbs: 2,  fats: 10, ingredients: ['Eggs', 'Green Tea'] },
      { name: 'Tuna Salad',                      calories: 200, protein: 25, carbs: 8,  fats: 6,  ingredients: ['Tuna', 'Cucumber', 'Tomato', 'Lemon'] },
    ],
    dinner: [
      { name: 'Grilled Chicken + Chapati + Salad', calories: 460, protein: 40, carbs: 40, fats: 10, ingredients: ['Grilled Chicken', 'Wheat Chapati', 'Green Salad'] },
      { name: 'Egg Fried Rice',                  calories: 420, protein: 20, carbs: 58, fats: 10, ingredients: ['Rice', 'Eggs', 'Vegetables', 'Soy Sauce'] },
      { name: 'Fish Tikka + Rice',               calories: 450, protein: 36, carbs: 48, fats: 10, ingredients: ['Fish', 'Rice', 'Spices', 'Lemon'] },
    ],
  },
  vegan: {
    breakfast: [
      { name: 'Chia Pudding with Coconut Milk',  calories: 260, protein: 7,  carbs: 38, fats: 10, ingredients: ['Chia Seeds', 'Coconut Milk', 'Berries'] },
      { name: 'Peanut Butter Banana Toast',      calories: 300, protein: 9,  carbs: 42, fats: 11, ingredients: ['Whole Wheat Bread', 'Peanut Butter', 'Banana'] },
      { name: 'Smoothie Bowl',                   calories: 280, protein: 6,  carbs: 48, fats: 8,  ingredients: ['Banana', 'Berries', 'Oats', 'Almond Milk'] },
    ],
    mid_morning: [
      { name: 'Mixed Nuts & Seeds',              calories: 170, protein: 5,  carbs: 10, fats: 14, ingredients: ['Almonds', 'Walnuts', 'Pumpkin Seeds'] },
      { name: 'Fresh Fruit Salad',               calories: 140, protein: 2,  carbs: 32, fats: 1,  ingredients: ['Seasonal Fruits', 'Lemon', 'Mint'] },
    ],
    lunch: [
      { name: 'Rajma Rice (Vegan)',              calories: 480, protein: 18, carbs: 78, fats: 6,  ingredients: ['Rajma', 'Rice', 'Tomato Gravy', 'Spices'] },
      { name: 'Tofu Stir Fry + Rice',            calories: 420, protein: 20, carbs: 58, fats: 10, ingredients: ['Tofu', 'Mixed Vegetables', 'Rice', 'Soy Sauce'] },
      { name: 'Dal + Roti + Sabzi',              calories: 440, protein: 16, carbs: 70, fats: 7,  ingredients: ['Toor Dal', 'Wheat Roti', 'Seasonal Vegetable'] },
    ],
    evening_snack: [
      { name: 'Roasted Chana + Coconut Water',   calories: 150, protein: 7,  carbs: 22, fats: 2,  ingredients: ['Roasted Chickpeas', 'Coconut Water'] },
    ],
    dinner: [
      { name: 'Vegetable Khichdi',               calories: 340, protein: 12, carbs: 58, fats: 6,  ingredients: ['Rice', 'Moong Dal', 'Vegetables'] },
      { name: 'Tofu Curry + Chapati',            calories: 380, protein: 18, carbs: 48, fats: 10, ingredients: ['Tofu', 'Wheat Chapati', 'Curry Gravy'] },
    ],
  },
};

const DAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
const REST_DAYS = [5, 6]; // Saturday = index 5, Sunday = index 6

module.exports = { workoutData, mealData, DAYS, REST_DAYS };
