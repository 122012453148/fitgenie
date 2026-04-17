const axios = require('axios');

exports.enhancePlanWithAI = async (userData, basePlan) => {
  const { age, weight, goal, targetArea } = userData;
  const { workout, diet, metrics } = basePlan;

  const prompt = `
User Details:
Age: ${age}
Weight: ${weight}kg
Goal: ${goal.replace('_', ' ')}
Target: ${targetArea.replace('_', ' ')}

Base Workout:
Exercises: ${workout.exercises.join(', ')}
Sets/Reps: ${workout.sets} sets of ${workout.reps}

Base Diet:
Breakfast: ${diet.meals.breakfast}
Lunch: ${diet.meals.lunch}
Dinner: ${diet.meals.dinner}
Snacks: ${diet.meals.snacks}

Health Metrics:
Calories: ${diet.calories} kcal
Protein: ${diet.protein} g

Instructions:
1. Improve this plan
2. Add a weekly workout schedule
3. Add tips and precautions
4. Make it simple for Indian lifestyle
5. Do NOT completely change exercises
6. Keep output structured with headings

Return ONLY a strictly formatted JSON object with the following keys, containing NO markdown backticks or extra text outside the JSON:
{
  "workoutPlan": "...",    // string with formatted workout
  "dietPlan": "...",       // string with formatted diet
  "calories": ${diet.calories},
  "protein": ${diet.protein},
  "waterIntake": ${metrics.waterIntake},
  "tips": "..."            // string with tips and precautions
}
  `;

  try {
    const response = await axios.post('http://localhost:11434/api/generate', {
      model: 'llama3',
      prompt: prompt,
      stream: false,
      format: 'json'
    });

    const aiResponse = JSON.parse(response.data.response);
    return aiResponse;
  } catch (error) {
    console.error('Ollama AI Enhancement Failed:', error.message);
    // Fallback if Ollama fails
    return null;
  }
};

exports.generateAIResponse = async (prompt) => {
  try {
    const response = await axios.post('http://localhost:11434/api/generate', {
      model: 'llama3',
      prompt: prompt,
      stream: false
    });
    return response.data.response;
  } catch (error) {
    console.error('Ollama AI Chat Failed:', error.message);
    throw new Error('AI temporarily unavailable');
  }
};
