import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import { profileAPI, planAPI } from '../api/api';
import { Activity, Target, Droplet, Star, ArrowRight } from 'lucide-react';
import toast from 'react-hot-toast';
import { motion } from 'framer-motion';

export default function Dashboard() {
  const [metrics, setMetrics] = useState(null);
  const [todayPlan, setTodayPlan] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        const [metricsRes, todayRes] = await Promise.all([
          profileAPI.getMetrics(),
          planAPI.getToday()
        ]);
        setMetrics(metricsRes.data.metrics);
        setTodayPlan(todayRes.data);
      } catch (err) {
        toast.error('Failed to load dashboard data');
      } finally {
        setLoading(false);
      }
    };
    fetchDashboardData();
  }, []);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.1 } }
  };
  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: { y: 0, opacity: 1 }
  };

  if (loading) return (
    <>
      <Navbar />
      <div className="spinner-wrap" style={{ minHeight: 'calc(100vh - 80px)' }}>
        <div className="spinner"></div>
      </div>
    </>
  );

  return (
    <div className="bg-blobs" style={{ minHeight: '100vh', backgroundAttachment: 'fixed' }}>
      <Navbar />
      <motion.div 
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="container" 
        style={styles.container}
      >
        
        {/* Header Section */}
        <motion.div variants={itemVariants} className="flex-between mb-xl mt-lg" style={{ flexWrap: 'wrap', gap: '20px' }}>
          <div>
            <h1 style={{ fontSize: '2.5rem' }}>Your <span className="text-teal">Dashboard</span> ✨</h1>
            <p style={{ fontSize: '1.1rem', marginTop: '5px' }}>Today is {todayPlan?.day}. Stay focused on your goals!</p>
          </div>
          <Link to="/progress" className="btn btn-primary" style={{ boxShadow: 'var(--shadow-md)' }}>
            Log Daily Progress
          </Link>
        </motion.div>

        {/* Metrics Grid */}
        <motion.div variants={containerVariants} className="grid-4 mb-xl">
          <motion.div variants={itemVariants} className="stat-card">
            <div className="stat-icon stat-icon-purple"><Activity size={28} /></div>
            <div>
              <div className="stat-value">{metrics?.tdee}</div>
              <div className="stat-label">TDEE (kcal)</div>
            </div>
          </motion.div>
          <motion.div variants={itemVariants} className="stat-card">
            <div className="stat-icon stat-icon-orange" style={{ background: 'var(--cta)' }}><Target size={28} /></div>
            <div>
              <div className="stat-value" style={{ color: 'var(--cta)' }}>{metrics?.dailyCalorieGoal}</div>
              <div className="stat-label">Calorie Goal</div>
            </div>
          </motion.div>
          <motion.div variants={itemVariants} className="stat-card">
            <div className="stat-icon stat-icon-teal" style={{ background: 'var(--accent)' }}><Droplet size={28} /></div>
            <div>
              <div className="stat-value">{metrics?.dailyWaterGoal}L</div>
              <div className="stat-label">Water Goal</div>
            </div>
          </motion.div>
          <motion.div variants={itemVariants} className="stat-card" style={{ position: 'relative', overflow: 'hidden' }}>
            <div className="stat-icon" style={{ background: 'var(--success)' }}><Star size={28} /></div>
            <div>
              <div className="stat-value">{metrics?.bmi}</div>
              <div className="stat-label">BMI ({metrics?.bmiCategory})</div>
            </div>
            {(metrics?.bmiCategory === 'Normal weight') && (
               <div className="pulse" style={{ position: 'absolute', top: '-10px', right: '-10px', width: '50px', height: '50px', background: 'rgba(46,213,115,0.2)', borderRadius: '50%' }}></div>
            )}
          </motion.div>
        </motion.div>

        {/* Today's Overview Grid */}
        <motion.div variants={containerVariants} className="grid-2">
          
          {/* Today's Workout */}
          <motion.div variants={itemVariants} className="card glass">
            <div className="flex-between mb-md">
              <h2 style={{ fontSize: '1.6rem', margin: 0, color: 'var(--text-primary)' }}>Today's Workout 🏃🏽‍♂️</h2>
              {todayPlan?.workout?.focus.includes('Rest') ? (
                <span className="badge badge-accent">Rest Day</span>
              ) : (
                <Link to="/plan" className="btn btn-secondary btn-sm" style={{ padding: '8px 14px' }}>
                  Play Demo <ArrowRight size={16} />
                </Link>
              )}
            </div>
            
            {todayPlan?.workout?.focus.includes('Rest') ? (
              <div className="text-center" style={{ padding: '50px 0', color: 'var(--text-muted)' }}>
                <motion.div animate={{ rotate: [0, 10, -10, 0] }} transition={{ repeat: Infinity, duration: 2 }}>
                  <Activity size={50} style={{ marginBottom: '15px', color: 'var(--accent)' }} />
                </motion.div>
                <h3 style={{ color: 'var(--text-primary)' }}>Enjoy Your Rest Day! 🧘🏽‍♀️</h3>
                <p>Recovery is where the muscles grow.</p>
              </div>
            ) : (
              <div>
                <div className="badge badge-primary mb-md" style={{ background: 'var(--primary)' }}>{todayPlan?.workout?.focus}</div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                  {todayPlan?.workout?.exercises?.slice(0,4).map((ex, idx) => (
                    <motion.div whileHover={{ scale: 1.02, boxShadow: 'var(--shadow-md)' }} key={idx} style={styles.listItem}>
                      <div>
                        <div style={{ color: 'var(--text-primary)', fontWeight: 700 }}>{ex.name}</div>
                        <div style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
                          {ex.sets} sets x {ex.reps} • Muscle: {ex.muscle}
                        </div>
                      </div>
                    </motion.div>
                  ))}
                  {todayPlan?.workout?.exercises?.length > 4 && (
                     <div className="text-center mt-sm" style={{ fontSize: '0.95rem' }}>
                       <Link to="/plan" style={{ color: 'var(--primary)', fontWeight: 'bold' }}>+ {todayPlan.workout.exercises.length - 4} more exercises</Link>
                     </div>
                  )}
                </div>
              </div>
            )}
          </motion.div>

          {/* Today's Diet */}
          <motion.div variants={itemVariants} className="card glass">
            <div className="flex-between mb-md">
               <h2 style={{ fontSize: '1.6rem', margin: 0, color: 'var(--text-primary)' }}>Today's Diet 🍲</h2>
               <Link to="/plan" className="btn btn-secondary btn-sm" style={{ padding: '8px 14px' }}>
                  View Full <ArrowRight size={16} />
               </Link>
            </div>
            
            {!todayPlan?.diet ? (
               <p style={{ color: 'var(--text-muted)' }}>No diet plan found.</p>
            ) : (
               <div>
                  <div className="flex-between mb-md" style={{ paddingBottom: '12px', borderBottom: '2px solid var(--border-subtle)' }}>
                     <span style={{ color: 'var(--text-secondary)', fontWeight: 600 }}>Total Planned Calories</span>
                     <span style={{ color: 'var(--cta)', fontWeight: 800, fontSize: '1.1rem' }}>{todayPlan.diet.totalCalories} kcal</span>
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                     {todayPlan.diet.meals.map((meal, idx) => (
                        <motion.div whileHover={{ scale: 1.02, boxShadow: 'var(--shadow-md)' }} key={idx} style={styles.listItem}>
                           <div>
                              <div style={{ color: 'var(--purple)', fontSize: '0.85rem', textTransform: 'uppercase', fontWeight: 800 }}>
                                 {meal.mealTime.replace('_', ' ')}
                              </div>
                              <div style={{ color: 'var(--text-primary)', fontWeight: 700, margin: '2px 0' }}>{meal.name}</div>
                              <div style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', fontWeight: 500 }}>
                                 {meal.protein}g P | {meal.carbs}g C | {meal.fats}g F
                              </div>
                           </div>
                           <div style={{ fontWeight: 800, color: 'white', background: 'var(--cta)', padding: '6px 12px', borderRadius: '10px' }}>
                             {meal.calories} kcal
                           </div>
                        </motion.div>
                     ))}
                  </div>
               </div>
            )}
          </motion.div>
        </motion.div>

      </motion.div>
    </div>
  );
}

const styles = {
  container: {
    maxWidth: '1200px',
    margin: '0 auto',
    padding: '40px 20px',
  },
  listItem: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: '16px',
    background: 'white',
    borderRadius: '16px',
    border: '1px solid var(--border-subtle)',
    boxShadow: 'var(--shadow-sm)',
    cursor: 'pointer',
    transition: 'var(--trans-fast)'
  }
};
