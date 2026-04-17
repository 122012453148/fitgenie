import { useState, useEffect } from 'react';
import Navbar from '../components/Navbar';
import { progressAPI } from '../api/api';
import toast from 'react-hot-toast';
import {
  Chart as ChartJS,
  CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend
} from 'chart.js';
import { Line } from 'react-chartjs-2';
import { TrendingDown, TrendingUp, Minus } from 'lucide-react';
import { motion } from 'framer-motion';

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend);

export default function ProgressPage() {
  const [stats, setStats] = useState(null);
  const [chartData, setChartData] = useState(null);
  const [logs, setLogs] = useState([]);
  const [loading, setLoading] = useState(true);
  
  const [formData, setFormData] = useState({
    weight: '', caloriesEaten: '', caloriesBurned: '',
    steps: '', waterConsumed: '', workoutDone: false,
    workoutDuration: '', mood: 'good', notes: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const fetchProgressData = async () => {
    try {
      const [statsRes, weeklyRes, allLogsRes] = await Promise.all([
        progressAPI.stats(),
        progressAPI.weekly(),
        progressAPI.getAll()
      ]);
      setStats(statsRes.data.stats);
      setChartData(weeklyRes.data.chartData);
      setLogs(allLogsRes.data.logs);
    } catch (err) {
      toast.error('Failed to load progress data');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProgressData();
  }, []);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData({ ...formData, [name]: type === 'checkbox' ? checked : value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    try {
      await progressAPI.log(formData);
      toast.success('Progress logged successfully! 🚀');
      setFormData({
        weight: '', caloriesEaten: '', caloriesBurned: '',
        steps: '', waterConsumed: '', workoutDone: false,
        workoutDuration: '', mood: 'good', notes: ''
      });
      fetchProgressData(); 
    } catch (err) {
      toast.error(err.response?.data?.error || 'Failed to log progress');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this log?')) {
      try {
        await progressAPI.delete(id);
        toast.success('Log deleted');
        fetchProgressData();
      } catch (err) {
        toast.error('Failed to delete log');
      }
    }
  };

  const chartConfig = {
    labels: chartData?.labels || [],
    datasets: [
      {
        label: 'Weight (kg)',
        data: chartData?.weight || [],
        borderColor: '#6C63FF',
        backgroundColor: 'rgba(108, 99, 255, 0.4)',
        tension: 0.4,
        borderWidth: 3,
        pointBackgroundColor: '#FE9EC7',
        pointRadius: 4,
      }
    ]
  };

  const chartOptions = {
    responsive: true,
    plugins: {
      legend: { position: 'top', labels: { color: '#2d2d3b', font: {family: 'Outfit', weight: 'bold'} } },
      title: { display: false }
    },
    scales: {
      y: { ticks: { color: '#5e5e78' }, grid: { color: 'rgba(0,0,0,0.05)' } },
      x: { ticks: { color: '#5e5e78' }, grid: { display: false } },
    }
  };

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
        
        <motion.div variants={itemVariants} className="text-center mb-xl">
          <h1 style={{ fontSize: '2.5rem' }}>Track <span className="text-teal">Progress</span> 📈</h1>
          <p style={{ marginTop: '5px' }}>Consistency is key. Log your daily metrics to see the magic happen.</p>
        </motion.div>

        {/* Top Stats Overview */}
        {stats && (
          <motion.div variants={containerVariants} className="grid-4 mb-xl">
            <motion.div variants={itemVariants} className="stat-card">
              <div>
                <div className="stat-label mb-sm">Weight Change</div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <span className="stat-value">{Math.abs(stats.weightChange)} kg</span>
                  {stats.weightChange < 0 ? <TrendingDown color="var(--success)" size={28} /> : 
                   stats.weightChange > 0 ? <TrendingUp color="var(--danger)" size={28} /> : 
                   <Minus color="var(--warning)" size={28} />}
                </div>
              </div>
            </motion.div>
            <motion.div variants={itemVariants} className="stat-card">
              <div>
                <div className="stat-label mb-sm">Workout Days</div>
                <div className="stat-value"><span style={{color:'var(--purple)'}}>{stats.workoutDays}</span> <span style={{fontSize:'1.2rem'}}>/ {stats.totalDays}</span></div>
              </div>
            </motion.div>
            <motion.div variants={itemVariants} className="stat-card">
              <div>
                <div className="stat-label mb-sm">Avg Calories Eaten</div>
                <div className="stat-value" style={{color: 'var(--cta)'}}>{stats.avgCaloriesEaten}</div>
              </div>
            </motion.div>
            <motion.div variants={itemVariants} className="stat-card">
              <div>
                <div className="stat-label mb-sm">Total Steps Tracked</div>
                <div className="stat-value" style={{color: 'var(--accent)'}}>{(stats.totalSteps / 1000).toFixed(1)}k</div>
              </div>
            </motion.div>
          </motion.div>
        )}

        <motion.div variants={containerVariants} className="grid-2">
          
          {/* Log Progress Form */}
          <motion.div variants={itemVariants} className="card glass">
            <h3 className="mb-lg" style={{borderBottom: '2px solid var(--border-subtle)', paddingBottom: '14px', color:'var(--text-primary)'}}>Log Today's Data</h3>
            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
              <div className="grid-2">
                <div className="form-group">
                  <label className="form-label">Current Weight (kg)</label>
                  <input type="number" step="0.1" name="weight" className="form-control" value={formData.weight} onChange={handleChange} required />
                </div>
                <div className="form-group">
                  <label className="form-label">Water Consumed (L)</label>
                  <input type="number" step="0.1" name="waterConsumed" className="form-control" value={formData.waterConsumed} onChange={handleChange} />
                </div>
              </div>
              
              <div className="grid-2">
                <div className="form-group">
                  <label className="form-label">Calories Eaten</label>
                  <input type="number" name="caloriesEaten" className="form-control" value={formData.caloriesEaten} onChange={handleChange} />
                </div>
                <div className="form-group">
                  <label className="form-label">Steps Walked</label>
                  <input type="number" name="steps" className="form-control" value={formData.steps} onChange={handleChange} />
                </div>
              </div>

              <div className="form-group" style={{ background: 'var(--bg-elevated)', padding: '16px', borderRadius: '16px', border: '1px solid var(--border-subtle)' }}>
                <label style={{ display: 'flex', alignItems: 'center', gap: '10px', cursor: 'pointer', fontWeight: 700, color: 'var(--text-primary)' }}>
                  <input type="checkbox" name="workoutDone" checked={formData.workoutDone} onChange={handleChange} style={{ width: '22px', height: '22px', accentColor: 'var(--primary)' }} />
                  Did you workout today?
                </label>
                {formData.workoutDone && (
                   <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} className="form-group mt-sm">
                     <label className="form-label mt-sm">Workout Duration (mins)</label>
                     <input type="number" name="workoutDuration" className="form-control" value={formData.workoutDuration} onChange={handleChange} required />
                   </motion.div>
                )}
              </div>

              <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} type="submit" className="btn btn-primary btn-full mt-sm" disabled={isSubmitting}>
                {isSubmitting ? 'Saving...' : 'Save Log Entry ✨'}
              </motion.button>
            </form>
          </motion.div>

          {/* Chart & History Content */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '30px' }}>
             
             {/* Chart */}
             <motion.div variants={itemVariants} className="card glass">
                <h3 className="mb-md" style={{ color: 'var(--text-primary)' }}>Weight Trend (Last 7 Days)</h3>
                <div style={{ background: 'var(--bg-elevated)', padding: '15px', borderRadius: '16px', border: '1px solid var(--border-subtle)' }}>
                  {chartData?.labels?.length > 0 ? (
                    <Line options={chartOptions} data={chartConfig} />
                  ) : (
                    <div className="text-center" style={{ padding: '40px 0', color: 'var(--text-muted)', fontWeight: 600 }}>Not enough data for chart yet.</div>
                  )}
                </div>
             </motion.div>

             {/* Recent Logs List */}
             <motion.div variants={itemVariants} className="card glass">
                <h3 className="mb-md" style={{ color: 'var(--text-primary)' }}>Recent History</h3>
                <div style={{ maxHeight: '300px', overflowY: 'auto', paddingRight: '8px' }}>
                   {logs.length === 0 ? (
                      <p className="text-center text-muted" style={{ padding: '20px' }}>No logs recorded yet.</p>
                   ) : (
                      logs.map((log) => (
                         <motion.div whileHover={{ scale: 1.02, x: 5 }} key={log._id} style={styles.logItem}>
                            <div className="flex-between">
                               <div style={{ fontWeight: 800, color: 'var(--text-primary)' }}>
                                 {new Date(log.date).toLocaleDateString('en-IN', { weekday: 'short', month: 'short', day: 'numeric' })}
                               </div>
                               <button onClick={() => handleDelete(log._id)} className="btn btn-danger btn-sm" style={{ padding: '6px 12px', fontSize: '0.75rem', borderRadius: '8px' }}>Delete</button>
                            </div>
                            <div className="grid-3 mt-sm pt-sm" style={{ borderTop: '2px solid var(--border-subtle)', fontSize: '0.9rem', fontWeight: 600 }}>
                               <div style={{ color: 'var(--text-secondary)' }}>Weight: <span style={{color:'var(--text-primary)', fontWeight: 800}}>{log.weight}kg</span></div>
                               <div style={{ color: 'var(--text-secondary)' }}>Cals: <span style={{color:'var(--cta)', fontWeight: 800}}>{log.caloriesEaten}</span></div>
                               <div style={{ color: 'var(--text-secondary)' }}>Workout: <span style={{color: log.workoutDone? 'var(--success)':'var(--danger)', fontWeight: 800}}>{log.workoutDone ? 'Yes' : 'No'}</span></div>
                            </div>
                         </motion.div>
                      ))
                   )}
                </div>
             </motion.div>

          </div>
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
  logItem: {
    background: 'white',
    padding: '16px 20px',
    borderRadius: '16px',
    marginBottom: '14px',
    border: '1px solid var(--border-subtle)',
    boxShadow: 'var(--shadow-sm)',
    cursor: 'pointer'
  }
};
