import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { profileAPI, planAPI } from '../api/api';
import toast from 'react-hot-toast';

export default function ProfileSetup() {
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const { updateUser, user } = useAuth();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    age: '', gender: 'male', height: '', weight: '',
    activityLevel: 'sedentary', goal: 'fat_loss',
    targetArea: 'full_body', dietType: 'veg', workoutLocation: 'both'
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const nextStep = () => setStep(step + 1);
  const prevStep = () => setStep(step - 1);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      // 1. Save Profile
      await profileAPI.create(formData);
      
      // 2. Automatically generate the first plan based on this profile
      await planAPI.generate();

      // 3. Update auth context to reflect profile completion
      updateUser({ isProfileComplete: true });
      
      toast.success('Profile created & Plan generated! 🎯');
      navigate('/dashboard');
    } catch (err) {
      toast.error(err.response?.data?.error || 'Failed to save profile');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={styles.container}>
      <div className="card glass fade-in" style={styles.card}>
        <div className="text-center mb-lg">
          <h2 style={{ fontFamily: 'Outfit', color: 'white' }}>
            Setup Your <span className="text-gradient">Profile</span>
          </h2>
          <p className="mt-sm">Step {step} of 3</p>
          <div className="progress-bar-wrap mt-md">
            <div className="progress-bar-fill" style={{ width: `${(step / 3) * 100}%` }}></div>
          </div>
        </div>

        <form onSubmit={step === 3 ? handleSubmit : (e) => { e.preventDefault(); nextStep(); }}>
          
          {/* STEP 1: Basic Body Metrics */}
          {step === 1 && (
            <div style={styles.formSection} className="fade-in">
              <div className="form-group mb-md">
                <label className="form-label">Gender</label>
                <select name="gender" className="form-control" value={formData.gender} onChange={handleChange}>
                  <option value="male">Male</option>
                  <option value="female">Female</option>
                  <option value="other">Other</option>
                </select>
              </div>
              <div className="form-group mb-md">
                <label className="form-label">Age (years)</label>
                <input type="number" name="age" className="form-control" placeholder="e.g. 25" value={formData.age} onChange={handleChange} required min="10" max="100"/>
              </div>
              <div className="grid-2 mb-md">
                <div className="form-group">
                  <label className="form-label">Height (cm)</label>
                  <input type="number" name="height" className="form-control" placeholder="e.g. 175" value={formData.height} onChange={handleChange} required min="100" max="250"/>
                </div>
                <div className="form-group">
                  <label className="form-label">Weight (kg)</label>
                  <input type="number" name="weight" className="form-control" placeholder="e.g. 70" value={formData.weight} onChange={handleChange} required min="30" max="300"/>
                </div>
              </div>
              <button type="submit" className="btn btn-primary btn-full mt-lg">Next Step</button>
            </div>
          )}

          {/* STEP 2: Goals & Activity */}
          {step === 2 && (
            <div style={styles.formSection} className="fade-in">
              <div className="form-group mb-md">
                <label className="form-label">Primary Goal</label>
                <select name="goal" className="form-control" value={formData.goal} onChange={handleChange}>
                  <option value="fat_loss">Fat Loss / Weight Loss</option>
                  <option value="muscle_gain">Muscle Gain / Bulking</option>
                  <option value="maintenance">Maintenance / Fit Lifestyle</option>
                </select>
              </div>
              <div className="form-group mb-md">
                <label className="form-label">Target Area focus</label>
                <select name="targetArea" className="form-control" value={formData.targetArea} onChange={handleChange}>
                  <option value="full_body">Full Body</option>
                  <option value="belly">Belly / Core</option>
                  <option value="thighs">Thighs / Legs</option>
                  <option value="chest">Chest</option>
                  <option value="arms">Arms</option>
                  <option value="back">Back</option>
                  <option value="shoulders">Shoulders</option>
                </select>
              </div>
              <div className="form-group mb-md">
                <label className="form-label">Current Activity Level</label>
                <select name="activityLevel" className="form-control" value={formData.activityLevel} onChange={handleChange}>
                  <option value="sedentary">Sedentary (Office job, little exercise)</option>
                  <option value="lightly_active">Lightly Active (1-3 days/week)</option>
                  <option value="moderately_active">Moderately Active (3-5 days/week)</option>
                  <option value="very_active">Very Active (6-7 days/week)</option>
                </select>
              </div>
              <div className="flex gap-md mt-lg">
                <button type="button" className="btn btn-secondary w-full" onClick={prevStep}>Back</button>
                <button type="submit" className="btn btn-primary w-full">Next Step</button>
              </div>
            </div>
          )}

          {/* STEP 3: Diet & Preferences */}
          {step === 3 && (
            <div style={styles.formSection} className="fade-in">
              <div className="form-group mb-md">
                <label className="form-label">Dietary Preference (Indian)</label>
                <select name="dietType" className="form-control" value={formData.dietType} onChange={handleChange}>
                  <option value="veg">Vegetarian</option>
                  <option value="non_veg">Non-Vegetarian</option>
                  <option value="vegan">Vegan</option>
                </select>
              </div>
              <div className="form-group mb-md">
                <label className="form-label">Workout Location</label>
                <select name="workoutLocation" className="form-control" value={formData.workoutLocation} onChange={handleChange}>
                  <option value="both">Both (Home or Gym)</option>
                  <option value="home">Home (No Equipment)</option>
                  <option value="gym">Gym (Full Equipment)</option>
                </select>
              </div>
              
              <div className="alert alert-info mt-lg mb-md">
                Based on these details, our AI will instantly generate your personalized 7-day Indian meal plan and workout routine!
              </div>

              <div className="flex gap-md">
                <button type="button" className="btn btn-secondary w-full" onClick={prevStep} disabled={loading}>Back</button>
                <button type="submit" className="btn btn-primary w-full" disabled={loading}>
                  {loading ? 'Generating...' : 'Finish & Generate Plan'}
                </button>
              </div>
            </div>
          )}

        </form>
      </div>
    </div>
  );
}

const styles = {
  container: {
    minHeight: '100vh',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    background: 'var(--bg-base)',
    padding: '20px',
  },
  card: {
    width: '100%',
    maxWidth: '500px',
    padding: '40px 30px',
  },
  formSection: {
    display: 'flex',
    flexDirection: 'column',
  }
};
