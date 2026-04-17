import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Activity, LogOut, User, Home, MessageSquare, Settings } from 'lucide-react';
import { motion } from 'framer-motion';

export default function Navbar() {
  const { user, logout } = useAuth();
  const location = useLocation();

  if (!user) return null; // Only show navbar when logged in

  const navLinks = [
    { name: 'Dashboard', path: '/dashboard', icon: <Home size={18} /> },
    { name: 'My Plan', path: '/plan', icon: <Activity size={18} /> },
    { name: 'Progress', path: '/progress', icon: <User size={18} /> },
    { name: 'AI Coach', path: '/ai-chat', icon: <MessageSquare size={18} /> },
  ];

  if (user.role === 'admin') {
    navLinks.push({ name: 'Admin', path: '/admin', icon: <Settings size={18} /> });
  }

  return (
    <nav className="navbar" style={styles.navbar}>
      <div className="container" style={styles.container}>
        <motion.div whileHover={{ scale: 1.05 }} className="logo" style={styles.logo}>
          <Link to="/dashboard" style={{ color: '#fff', textDecoration: 'none' }}>
            <span style={{ color: 'var(--accent)' }}>Fit</span>Genie
          </Link>
        </motion.div>
        
        <div className="nav-links" style={styles.navLinks}>
          {navLinks.map((link) => {
            const isActive = location.pathname === link.path;
            return (
              <Link key={link.path} to={link.path} style={{ position: 'relative', textDecoration: 'none' }}>
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  style={{
                    ...styles.link,
                    color: isActive ? '#fff' : 'rgba(255,255,255,0.7)',
                    fontWeight: isActive ? 700 : 500,
                  }}
                >
                  {link.icon} <span style={styles.linkText}>{link.name}</span>
                </motion.div>
                {isActive && (
                  <motion.div
                    layoutId="activeTab"
                    style={{
                      position: 'absolute',
                      bottom: -18,
                      left: 0,
                      right: 0,
                      height: '3px',
                      background: 'var(--cta)',
                      borderRadius: '4px',
                      boxShadow: '0 0 10px var(--cta)'
                    }}
                  />
                )}
              </Link>
            );
          })}
        </div>

        <div className="user-actions" style={styles.userActions}>
          <div style={styles.userInfo}>
            <motion.div whileHover={{ rotate: 10 }} style={styles.avatar}>{user.name.charAt(0).toUpperCase()}</motion.div>
            <span style={styles.userName}>{user.name.split(' ')[0]}</span>
          </div>
          <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} onClick={logout} className="btn btn-secondary btn-sm" style={{ padding: '8px 16px', background: 'transparent', color: 'white', borderColor: 'rgba(255,255,255,0.3)' }}>
            <LogOut size={16} /> Logout
          </motion.button>
        </div>
      </div>
    </nav>
  );
}

const styles = {
  navbar: {
    background: 'var(--bg-nav)', // deep purple
    backdropFilter: 'blur(20px)',
    WebkitBackdropFilter: 'blur(20px)',
    borderBottom: '1px solid rgba(255, 255, 255, 0.1)',
    position: 'sticky',
    top: 0,
    zIndex: 100,
    height: '75px',
    boxShadow: '0 4px 20px rgba(0, 0, 0, 0.15)'
  },
  container: {
    maxWidth: '1200px',
    margin: '0 auto',
    padding: '0 20px',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    height: '100%',
  },
  logo: {
    fontFamily: 'Outfit',
    fontSize: '1.6rem',
    fontWeight: 800,
  },
  navLinks: {
    display: 'flex',
    gap: '28px',
    height: '100%',
    alignItems: 'center'
  },
  link: {
    display: 'flex',
    alignItems: 'center',
    gap: '6px',
    fontSize: '0.95rem',
    transition: 'color 0.2s',
  },
  linkText: {
    display: 'inline-block',
  },
  userActions: {
    display: 'flex',
    alignItems: 'center',
    gap: '20px',
  },
  userInfo: {
    display: 'flex',
    alignItems: 'center',
    gap: '10px',
  },
  avatar: {
    width: '38px',
    height: '38px',
    borderRadius: '12px',
    background: 'var(--grad-primary)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontWeight: 'bold',
    fontSize: '1.1rem',
    color: '#fff',
    boxShadow: 'var(--shadow-sm)'
  },
  userName: {
    fontSize: '1rem',
    fontWeight: 600,
    color: '#fff',
  },
};
