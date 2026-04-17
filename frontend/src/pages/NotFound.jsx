import { Link } from 'react-router-dom';
import { FiAlertTriangle } from 'react-icons/fi';

export default function NotFound() {
  return (
    <div style={styles.container}>
      <FiAlertTriangle size={80} color="var(--primary)" style={{ marginBottom: '20px' }} />
      <h1 style={{ fontSize: '4rem', margin: 0, fontFamily: 'Outfit' }}>404</h1>
      <h2 style={{ color: 'var(--text-secondary)', marginBottom: '30px' }}>Page Not Found</h2>
      <p style={{ maxWidth: '400px', margin: '0 auto 40px', color: 'var(--text-muted)' }}>
        The page you are looking for doesn't exist or has been moved. Keep pushing forward!
      </p>
      <Link to="/" className="btn btn-primary btn-lg">Back to Home</Link>
    </div>
  );
}

const styles = {
  container: {
    minHeight: '100vh',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    textAlign: 'center',
    background: 'var(--bg-base)',
    padding: '20px',
  }
};
