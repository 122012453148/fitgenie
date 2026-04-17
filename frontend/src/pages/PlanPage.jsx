import { useState, useEffect } from 'react';
import Navbar from '../components/Navbar';
import { planAPI } from '../api/api';
import toast from 'react-hot-toast';
import { VideoOff, PlayCircle, Info } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const VIDEO_MAP = {
  'burpees': 'dZgVxBS6GkI',
  'push-ups': 'IODxDxX7oi4',
  'squats': 'gcNh17Ckjgg',
  'plank': 'pSHjTRCQxIw',
  'lunges': 'QOVaHwm-Q6U',
  'bench press': 'rxD321l2svE',
  'deadlifts': 'op9kVnSso6Q',
  'pull-ups': 'eGo4IYPNBG4',
  'bicep curls': 'ykJmrZ5v0Oo',
  'tricep dips': '0326dy_-CzM',
  'crunches': 'Xyd_fa5zoEU',
  'mountain climbers': 'nmwgirgXLYM',
  'leg press': 'IZxyjW7MPJQ',
  'chest fly': 'eozdVDA78K0',
  'hammer curls': 'zC3nLlEvin4',
  'running': '_kGESn8ArrU'
};

const EXERCISE_EMOJIS = {
  'chest': '🏋️',
  'abs': '🔥',
  'belly': '🔥',
  'legs': '🦵',
  'arms': '💪',
  'back': '🦍',
  'full body': '🏃'
};

export default function PlanPage() {
  const [plan, setPlan] = useState(null);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('workout'); // 'workout' or 'diet'
  const [selectedDay, setSelectedDay] = useState('Monday');

  const DAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];

  useEffect(() => {
    const fetchPlan = async () => {
      try {
        const { data } = await planAPI.get();
        setPlan(data.plan);
      } catch (err) {
        toast.error('Failed to load plan');
      } finally {
        setLoading(false);
      }
    };
    fetchPlan();
  }, []);

  if (loading) return <div className="spinner-wrap" style={{ minHeight: '100vh' }}><div className="spinner"></div></div>;
  if (!plan) return <div className="text-center mt-xl text-muted">No plan available. Update profile to generate one.</div>;

  const currentWorkout = plan.workoutPlan.find(w => w.day === selectedDay);
  const currentDiet = plan.dietPlan.find(d => d.day === selectedDay);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.15 } }
  };
  const cardVariants = {
    hidden: { y: 20, opacity: 0, scale: 0.95 },
    visible: { y: 0, opacity: 1, scale: 1 }
  };

  return (
    <div className="bg-blobs" style={{ minHeight: '100vh', backgroundAttachment: 'fixed' }}>
      <Navbar />
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="container" style={styles.container}
      >
        
        <div className="text-center mb-xl">
          <h1 style={{ fontSize: '2.8rem' }}>Your 7-Day <span className="text-teal" style={{ color: 'var(--primary)' }}>Master Plan</span> 🏆</h1>
          <p style={{ fontSize: '1.1rem', marginTop: '10px' }}>Target: {plan.targetArea.replace('_', ' ').toUpperCase()} • Goal: {plan.goal.replace('_', ' ').toUpperCase()}</p>
        </div>

        {/* Day Selector */}
        <div className="flex gap-sm mb-lg" style={{ overflowX: 'auto', paddingBottom: '15px' }}>
          {DAYS.map(day => {
            const isSelected = selectedDay === day;
            return (
              <button
                key={day}
                className={`btn ${isSelected ? 'btn-primary' : 'btn-secondary'}`}
                onClick={() => setSelectedDay(day)}
                style={{ flex: '0 0 auto', position: 'relative' }}
              >
                {day}
              </button>
            )
          })}
        </div>

        {/* Plan Type Toggle */}
        <div className="flex mb-lg" style={{ background: 'var(--bg-elevated)', borderRadius: 'var(--radius-md)', padding: '6px', maxWidth: '340px', margin: '0 auto 30px', boxShadow: 'inset 0 2px 4px rgba(0,0,0,0.05)' }}>
          <button
            style={{ ...styles.tabBtn, color: activeTab === 'workout' ? 'var(--text-light)' : 'var(--text-secondary)', position: 'relative' }}
            onClick={() => setActiveTab('workout')}
          >
            {activeTab === 'workout' && <motion.div layoutId="tabBg" style={styles.activeTabBg} />}
            <span style={{ position: 'relative', zIndex: 1 }}>Workout</span>
          </button>
          <button
            style={{ ...styles.tabBtn, color: activeTab === 'diet' ? 'var(--text-light)' : 'var(--text-secondary)', position: 'relative' }}
            onClick={() => setActiveTab('diet')}
          >
            {activeTab === 'diet' && <motion.div layoutId="tabBg" style={styles.activeTabBg} className="btn-accent" />}
            <span style={{ position: 'relative', zIndex: 1 }}>Diet Planner</span>
          </button>
        </div>

        {/* Workout Plan View */}
        <AnimatePresence mode="wait">
          {activeTab === 'workout' && currentWorkout && (
            <motion.div 
              key={`workout-${selectedDay}`}
              variants={containerVariants}
              initial="hidden"
              animate="visible"
              exit={{ opacity: 0, y: -20 }}
              className="card glass"
            >
               <div className="flex-between mb-lg" style={{ borderBottom: '2px solid var(--border-subtle)', paddingBottom: '20px' }}>
                 <div>
                    <h2 style={{ margin: 0, color: 'var(--text-primary)' }}>{selectedDay} Workout 🔥</h2>
                    <div className="badge badge-accent mt-sm" style={{ background: 'var(--primary)', color: 'white' }}>{currentWorkout.focus}</div>
                 </div>
                 <div className="text-right">
                    <div style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', fontWeight: 700 }}>Duration</div>
                    <div style={{ fontSize: '1.4rem', fontWeight: '800', color: 'var(--cta)' }}>{currentWorkout.duration} mins</div>
                 </div>
               </div>

               {currentWorkout.exercises.length === 0 ? (
                  <div className="text-center" style={{ padding: '60px 0', color: 'var(--text-secondary)' }}>
                    <h3 style={{ fontSize: '1.8rem', color: 'var(--primary)'}}>Rest Day 🧘🏽‍♂️</h3>
                    <p style={{ marginTop: '10px' }}>Take it easy and let your muscles recover.</p>
                  </div>
               ) : (
                  <motion.div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                    {currentWorkout.exercises.map((ex, idx) => {
                      const emoji = Object.entries(EXERCISE_EMOJIS).find(([k]) => ex.muscle.toLowerCase().includes(k))?.[1] || '💪';
                      return (
                        <motion.div variants={cardVariants} whileHover={{ scale: 1.01, boxShadow: 'var(--shadow-lg)' }} key={idx} style={styles.exerciseCard}>
                           {/* Dynamic Image with Unsplash requirement and Fallback */}
                           <div style={{ position: 'relative' }}>
                             <img
                               src={`https://source.unsplash.com/featured/?${encodeURIComponent(ex.name)} exercise`}
                               alt={ex.name}
                               style={{ width: '100%', height: '220px', objectFit: 'cover', borderRadius: '16px', marginBottom: '12px', background: 'var(--bg-elevated)' }}
                               onError={(e) => { e.target.src = `https://placehold.co/800x400/982598/ffffff/png?text=${encodeURIComponent(ex.name)}`; e.target.onerror = null; }}
                             />
                             <div style={{ position: 'absolute', top: 12, right: 12 }} className="badge badge-purple tooltip">
                               <PlayCircle size={16} /> <span className="tooltiptext">Watch demo below!</span>
                             </div>
                           </div>
                           
                           <div className="flex-between mb-sm mt-md">
                              <h3 style={{ fontSize: '1.4rem', margin: 0, display: 'flex', alignItems: 'center', gap: '8px' }}>
                                 {ex.name} {emoji}
                              </h3>
                              <span className="badge badge-warning" style={{ background: 'var(--accent)', color: 'white' }}>{ex.muscle}</span>
                           </div>
                           
                           <div className="grid-3 mt-md mb-lg" style={{ background: 'var(--bg-elevated)', padding: '16px', borderRadius: '14px' }}>
                              <div>
                                <div style={styles.label}>Sets & Reps</div>
                                <div style={styles.value}>{ex.sets} sets × {ex.reps}</div>
                              </div>
                              <div>
                                <div style={styles.label}>Rest</div>
                                <div style={styles.value}>{ex.rest}</div>
                              </div>
                              <div>
                                <div style={styles.label}>Equipment</div>
                                <div style={styles.value}>{ex.equipment}</div>
                              </div>
                           </div>
                           
                           {/* YouTube Video Embeds */}
                           <iframe
                               style={{ width: '100%', height: '220px', marginTop: '12px', borderRadius: '16px', border: 'none', boxShadow: 'var(--shadow-sm)' }}
                               src={VIDEO_MAP[ex.name?.toLowerCase()] ? `https://www.youtube.com/embed/${VIDEO_MAP[ex.name.toLowerCase()]}` : `https://www.youtube.com/embed?listType=search&list=${encodeURIComponent(ex.name)} exercise form`}
                               allowFullScreen
                               title={`${ex.name} demo`}
                           ></iframe>
                        </motion.div>
                      )
                    })}
                  </motion.div>
               )}
            </motion.div>
          )}

          {/* Diet Plan View */}
          {activeTab === 'diet' && currentDiet && (
            <motion.div 
              key={`diet-${selectedDay}`}
              variants={containerVariants}
              initial="hidden"
              animate="visible"
              exit={{ opacity: 0, y: -20 }}
              className="card glass"
            >
               <div className="flex-between mb-lg" style={{ borderBottom: '2px solid var(--border-subtle)', paddingBottom: '20px' }}>
                 <div>
                    <h2 style={{ margin: 0, color: 'var(--text-primary)' }}>{selectedDay} Diet Chart 🥗</h2>
                    <div className="badge badge-success mt-sm" style={{ background: 'var(--primary)', color: 'white' }}>{plan.dietType.replace('_', ' ').toUpperCase()} Menu</div>
                 </div>
                 <div className="text-right">
                    <div style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', fontWeight: 700 }}>Total Calories</div>
                    <div style={{ fontSize: '1.4rem', fontWeight: '800', color: 'var(--cta)' }}>~{currentDiet.totalCalories} kcal</div>
                 </div>
               </div>

               <motion.div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                  {currentDiet.meals.map((meal, idx) => (
                    <motion.div variants={cardVariants} whileHover={{ scale: 1.01 }} key={idx} style={styles.exerciseCard}>
                       <div className="flex-between mb-sm">
                          <div>
                            <div style={{ fontSize: '0.9rem', color: 'var(--primary)', textTransform: 'uppercase', fontWeight: 800, marginBottom: '6px' }}>
                              {meal.mealTime.replace('_', ' ')}
                            </div>
                            <h3 style={{ fontSize: '1.2rem', margin: 0 }}>{meal.name}</h3>
                          </div>
                          <div style={{ fontSize: '1.2rem', fontWeight: '800', color: 'white', background: 'var(--grad-primary)', padding: '6px 14px', borderRadius: '12px' }}>
                            {meal.calories} kcal
                          </div>
                       </div>
                       
                       <div className="grid-3 mt-md pt-sm" style={{ borderTop: '1px solid var(--border-subtle)' }}>
                          <div>
                            <div style={styles.label}>Protein</div>
                            <div style={styles.value}>{meal.protein}g</div>
                            <div className="progress-bar-wrap mt-sm" style={{height: '4px'}}><motion.div initial={{width:0}} whileInView={{width: '60%'}} viewport={{ once: true }} className="progress-bar-fill" style={{background: 'var(--grad-purple)'}}></motion.div></div>
                          </div>
                          <div>
                            <div style={styles.label}>Carbs</div>
                            <div style={styles.value}>{meal.carbs}g</div>
                            <div className="progress-bar-wrap mt-sm" style={{height: '4px'}}><motion.div initial={{width:0}} whileInView={{width: '80%'}} viewport={{ once: true }} className="progress-bar-fill" style={{background: 'var(--cta)'}}></motion.div></div>
                          </div>
                          <div>
                            <div style={styles.label}>Fats</div>
                            <div style={styles.value}>{meal.fats}g</div>
                            <div className="progress-bar-wrap mt-sm" style={{height: '4px'}}><motion.div initial={{width:0}} whileInView={{width: '40%'}} viewport={{ once: true }} className="progress-bar-fill" style={{background: 'var(--accent)'}}></motion.div></div>
                          </div>
                       </div>
                       
                       <div className="mt-md" style={{ fontSize: '0.95rem', color: 'var(--text-secondary)', background: 'var(--bg-elevated)', padding: '12px', borderRadius: '10px' }}>
                          <strong>Ingredients:</strong> <span style={{ color: 'var(--text-primary)' }}>{meal.ingredients.join(', ')}</span>
                       </div>
                    </motion.div>
                  ))}
               </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>

      {/* Tooltip CSS helper directly here */}
      <style>{`
        .tooltip { position: relative; cursor: pointer; display: flex; align-items: center; gap: 4px; }
        .tooltip .tooltiptext {
          visibility: hidden; width: 140px; background-color: var(--bg-card);
          color: var(--text-primary); text-align: center; border-radius: 8px;
          padding: 8px; position: absolute; z-index: 1; bottom: 125%; left: 50%;
          margin-left: -70px; opacity: 0; transition: opacity 0.3s;
          box-shadow: var(--shadow-md); font-size: 0.8rem; font-weight: 600;
        }
        .tooltip:hover .tooltiptext { visibility: visible; opacity: 1; }
      `}</style>
    </div>
  );
}

const styles = {
  container: {
    maxWidth: '900px',
    margin: '0 auto',
    padding: '40px 20px',
  },
  tabBtn: {
    flex: 1,
    padding: '12px',
    border: 'none',
    background: 'transparent',
    borderRadius: 'var(--radius-sm)',
    fontWeight: 700,
    cursor: 'pointer',
    transition: 'var(--trans-fast)',
  },
  activeTabBg: {
    position: 'absolute',
    top: 0, left: 0, right: 0, bottom: 0,
    background: 'var(--grad-primary)',
    borderRadius: 'var(--radius-sm)',
    zIndex: 0,
  },
  exerciseCard: {
    background: 'white',
    borderRadius: '20px',
    padding: '24px',
    border: '1px solid var(--border-subtle)',
    boxShadow: 'var(--shadow-sm)',
    transition: 'box-shadow 0.2s',
  },
  label: {
    fontSize: '0.85rem',
    color: 'var(--text-secondary)',
    textTransform: 'uppercase',
    fontWeight: 700,
  },
  value: {
    fontSize: '1.05rem',
    color: 'var(--text-primary)',
    fontWeight: 800,
    marginTop: '4px',
  }
};
