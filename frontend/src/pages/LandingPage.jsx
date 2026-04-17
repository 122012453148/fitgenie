import { Link } from 'react-router-dom';
import { Activity, Target, Zap, CheckCircle, User } from 'lucide-react';
import { motion } from 'framer-motion';

export default function LandingPage() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.2 } }
  };
  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: { y: 0, opacity: 1 }
  };

  return (
    <div style={styles.container} className="bg-blobs">
      {/* Navbar area for landing */}
      <nav style={styles.nav}>
        <motion.div initial={{ x: -20, opacity: 0 }} animate={{ x: 0, opacity: 1 }} style={styles.logo}>
          <span className="text-gradient">Fit</span>Genie
        </motion.div>
        <motion.div initial={{ x: 20, opacity: 0 }} animate={{ x: 0, opacity: 1 }} className="flex gap-md">
          <Link to="/login" className="btn btn-secondary">Login</Link>
          <Link to="/register" className="btn btn-primary">Start Free</Link>
        </motion.div>
      </nav>

      {/* Hero Section */}
      <section style={styles.hero}>
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          style={styles.heroContent}
        >
          <motion.div variants={itemVariants} className="badge badge-warning" style={{ marginBottom: '20px' }}>
            <Zap size={16} /> AI-Powered Indian Fitness
          </motion.div>
          
          <motion.h1 variants={itemVariants}>
            Your Personal AI <br />
            <span className="text-teal">Fitness Coach & Dietitian</span>
          </motion.h1>
          
          <motion.p variants={itemVariants} style={styles.heroSubtitle}>
             Get personalized workout plans and Indian diet charts tailored to your body type, goals, and food preferences. Stop guessing, start transforming. 💪✨
          </motion.p>
          
          <motion.div variants={itemVariants} className="flex gap-md" style={{ marginTop: '30px' }}>
            <Link to="/register" className="btn btn-primary btn-lg">Generate My Plan 🚀</Link>
          </motion.div>
          
          <motion.div variants={containerVariants} style={styles.stats} className="mt-xl gap-lg flex">
            <motion.div variants={itemVariants}><strong style={{fontSize: '1.8rem', color: 'var(--text-primary)'}}>10k+</strong><br/><span style={{fontSize: '0.9rem', color: 'var(--text-secondary)'}}>Users</span></motion.div>
            <motion.div variants={itemVariants}><strong style={{fontSize: '1.8rem', color: 'var(--primary)'}}>500+</strong><br/><span style={{fontSize: '0.9rem', color: 'var(--text-secondary)'}}>Recipes</span></motion.div>
            <motion.div variants={itemVariants}><strong style={{fontSize: '1.8rem', color: 'var(--cta)'}}>AI</strong><br/><span style={{fontSize: '0.9rem', color: 'var(--text-secondary)'}}>Powered</span></motion.div>
          </motion.div>
        </motion.div>
        
        <motion.div 
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, type: 'spring' }}
          style={styles.heroImage} 
        >
           <motion.div 
             animate={{ y: [-10, 10, -10] }}
             transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
             className="card glass" style={{ padding: '30px', maxWidth: '350px' }}
           >
              <div className="flex-between mb-md">
                <h3 style={{ color: 'var(--text-primary)' }}>Today's Plan</h3>
                <span className="badge badge-success">On Track 🔥</span>
              </div>
              <div className="form-group mb-lg">
                <div className="flex-between mb-sm">
                  <span style={{fontSize: '0.9rem', color: 'var(--text-secondary)', fontWeight: 600}}>Calories</span>
                  <span style={{fontSize: '0.95rem', color: 'var(--accent-dark)', fontWeight: 700}}>1800 / 2200 kcal</span>
                </div>
                <div className="progress-bar-wrap">
                  <div className="progress-bar-fill" style={{ width: '80%' }}></div>
                </div>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
                <div style={styles.fakeListItem}>
                  <div style={{...styles.fakeIcon, background: 'rgba(46,213,115,0.1)'}}><CheckCircle color="var(--success)" size={20} /></div>
                  <div>
                    <div style={{color: 'var(--text-primary)', fontSize: '0.95rem', fontWeight: 600}}>Breakfast</div>
                    <div style={{fontSize: '0.85rem', color: 'var(--text-secondary)'}}>Poha with Peanuts</div>
                  </div>
                </div>
                <div style={styles.fakeListItem}>
                  <div style={{...styles.fakeIcon, background: 'rgba(108,99,255,0.1)'}}><Activity color="var(--purple)" size={20} /></div>
                  <div>
                    <div style={{color: 'var(--text-primary)', fontSize: '0.95rem', fontWeight: 600}}>Workout</div>
                    <div style={{fontSize: '0.85rem', color: 'var(--text-secondary)'}}>Abs & Core • 45 min</div>
                  </div>
                </div>
              </div>
           </motion.div>
        </motion.div>
      </section>

      {/* Features */}
      <section style={styles.features}>
        <div className="container" style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 20px' }}>
           <motion.h2 
             initial={{ opacity: 0, y: 20 }}
             whileInView={{ opacity: 1, y: 0 }}
             viewport={{ once: true }}
             className="text-center mb-xl"
           >
             How <span className="text-gradient">FitGenie</span> Works
           </motion.h2>
           
           <div className="grid-3">
              <motion.div whileHover={{ y: -8 }} className="card">
                 <div className="stat-icon stat-icon-purple" style={{ marginBottom: '20px' }}>
                    <User size={24} />
                 </div>
                 <h3>1. Build Profile</h3>
                 <p className="mt-sm">Enter your body metrics, goals, and dietary preferences (veg/non-veg/vegan) to calculate your TDEE.</p>
              </motion.div>
              <motion.div whileHover={{ y: -8 }} className="card">
                 <div className="stat-icon stat-icon-teal" style={{ marginBottom: '20px' }}>
                    <Activity size={24} />
                 </div>
                 <h3>2. Get Smart Plans</h3>
                 <p className="mt-sm">Our AI generates a 7-day workout routine and a calorie-matched Indian diet chart instantly.</p>
              </motion.div>
              <motion.div whileHover={{ y: -8 }} className="card">
                 <div className="stat-icon stat-icon-orange" style={{ marginBottom: '20px' }}>
                    <Target size={24} />
                 </div>
                 <h3>3. Track & Chat</h3>
                 <p className="mt-sm">Log daily progress, monitor weight, and chat with your AI coach anytime for alternative exercises or meals.</p>
              </motion.div>
           </div>
        </div>
      </section>
    </div>
  );
}

const styles = {
  container: {
    minHeight: '100vh',
    display: 'flex',
    flexDirection: 'column',
  },
  nav: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: '24px 5%',
    background: 'transparent',
    position: 'absolute',
    top: 0, left: 0, right: 0,
    zIndex: 100
  },
  logo: {
    fontFamily: 'Outfit',
    fontSize: '2rem',
    fontWeight: 800,
    color: 'var(--text-primary)',
  },
  hero: {
    flex: 1,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: '100px 5% 60px',
    minHeight: 'calc(100vh - 80px)',
    position: 'relative',
    overflow: 'hidden',
  },
  heroContent: {
    flex: 1,
    maxWidth: '650px',
    zIndex: 10,
  },
  heroSubtitle: {
    fontSize: '1.15rem',
    marginTop: '20px',
    color: 'var(--text-secondary)',
    lineHeight: 1.6,
  },
  heroImage: {
    flex: 1,
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 10,
  },
  features: {
    padding: '100px 0',
    background: 'var(--bg-surface)',
    borderTop: '1px solid var(--border-subtle)',
  },
  fakeListItem: {
    display: 'flex',
    alignItems: 'center',
    gap: '16px',
    padding: '14px',
    background: 'var(--bg-elevated)',
    borderRadius: '16px',
    border: '1px solid var(--border-subtle)'
  },
  fakeIcon: {
    width: '46px', height: '46px',
    borderRadius: '12px',
    display: 'flex', alignItems: 'center', justifyContent: 'center',
    fontSize: '1.3rem'
  }
};
