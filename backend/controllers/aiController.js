const Profile = require('../models/Profile');
const aiService = require('../services/aiService');

/**
 * @route   POST /api/ai/chat
 * @desc    Chat with FitGenie AI assistant
 * @access  Private
 */
exports.chat = async (req, res) => {
  const { message } = req.body;
  if (!message) return res.status(400).json({ error: 'Message is required.' });

  try {
    const profile = await Profile.findOne({ user: req.user._id });

    // Build personalized system context from user profile
    const systemPrompt = `You are FitGenie, an expert AI fitness coach and nutritionist specializing in Indian lifestyle and diet.
You provide personalized, actionable fitness and nutrition advice.
${profile ? `
User Profile:
- Age: ${profile.age}, Gender: ${profile.gender}
- Height: ${profile.height}cm, Weight: ${profile.weight}kg
- BMI: ${profile.bmi} (Goal: ${profile.goal.replace('_', ' ')})
- Target Area: ${profile.targetArea.replace('_', ' ')}
- Diet Type: ${profile.dietType.replace('_', ' ')}
- Activity Level: ${profile.activityLevel.replace('_', ' ')}
- Daily Calorie Goal: ${profile.dailyCalorieGoal} kcal
- Daily Water Goal: ${profile.dailyWaterGoal}L
` : ''}
Always provide:
1. Clear, concise answers tailored to Indian context
2. Practical Indian meal suggestions when discussing diet
3. Home-friendly exercise alternatives
4. Motivational tone
Keep responses under 300 words. Use bullet points for clarity.

User Message:
${message}`;

    const reply = await aiService.generateAIResponse(systemPrompt);
    res.json({ reply, usage: 'Ollama Llama3 local' });

  } catch (err) {
    console.error('AI Error:', err.message);
    res.json({
      reply: "AI temporarily unavailable, showing base plan. Please make sure Ollama is running.",
      fallback: true,
    });
  }
};

/**
 * @route   POST /api/ai/suggest
 * @desc    Get AI-based adaptive plan suggestions
 * @access  Private
 */
exports.getSuggestions = async (req, res) => {
  try {
    const profile = await Profile.findOne({ user: req.user._id });
    if (!profile) return res.status(404).json({ error: 'Profile not found.' });

    const prompt = `Based on this fitness profile, give 5 specific personalized tips:
- Goal: ${profile.goal}, Target: ${profile.targetArea}
- BMI: ${profile.bmi}, Calories/day: ${profile.dailyCalorieGoal}
Format as a JSON array of { tip, category } objects. Categories: nutrition, workout, lifestyle, hydration, sleep.

Return ONLY a strictly formatted JSON array containing NO markdown backticks or extra text outside the JSON.`;

    const rawReply = await aiService.generateAIResponse(prompt);
    
    let suggestions;
    try {
      suggestions = JSON.parse(rawReply);
    } catch {
      suggestions = getDefaultSuggestions(profile.goal);
    }

    res.json({ suggestions });
  } catch (err) {
    res.json({ suggestions: getDefaultSuggestions('maintenance') });
  }
};

const getDefaultSuggestions = (goal) => [
  { tip: 'Drink at least 8 glasses of water daily to boost metabolism', category: 'hydration' },
  { tip: goal === 'fat_loss' ? 'Walk 10,000 steps daily to burn extra calories' : 'Focus on progressive overload in your workouts', category: 'workout' },
  { tip: 'Eat a protein-rich breakfast within 1 hour of waking up', category: 'nutrition' },
  { tip: 'Sleep 7–8 hours to optimize hormones and recovery', category: 'sleep' },
  { tip: 'Avoid processed foods and sugary drinks for better results', category: 'lifestyle' },
];

module.exports = exports;
