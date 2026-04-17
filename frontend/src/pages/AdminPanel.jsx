import { useState, useEffect } from 'react';
import Navbar from '../components/Navbar';
import { adminAPI } from '../api/api';
import toast from 'react-hot-toast';
import { FiUsers, FiFileText, FiActivity, FiShield } from 'react-icons/fi';

export default function AdminPanel() {
  const [stats, setStats] = useState(null);
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchAdminData = async () => {
    try {
      const [statsRes, usersRes] = await Promise.all([
        adminAPI.getStats(),
        adminAPI.getUsers(1) // Just page 1 for simple demo
      ]);
      setStats(statsRes.data.stats);
      setUsers(usersRes.data.users);
    } catch (err) {
      toast.error('Failed to load admin data');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAdminData();
  }, []);

  const handleToggleActive = async (id) => {
    try {
      await adminAPI.toggleActive(id);
      toast.success('User status updated');
      fetchAdminData();
    } catch (err) {
      toast.error('Failed to update user');
    }
  };

  const handleRoleChange = async (id, newRole) => {
    try {
      await adminAPI.updateRole(id, newRole);
      toast.success('Role updated');
      fetchAdminData();
    } catch (err) {
      toast.error('Failed to update role');
    }
  };

  const handleDeleteUser = async (id) => {
    if (window.confirm('WARNING: This will permanently delete the user and ALL their data (profile, plans, logs). Proceed?')) {
      try {
        await adminAPI.deleteUser(id);
        toast.success('User permanently deleted');
        fetchAdminData();
      } catch (err) {
        toast.error('Failed to delete user');
      }
    }
  };

  if (loading) return <div className="spinner-wrap"><div className="spinner"></div></div>;

  return (
    <>
      <Navbar />
      <div className="container" style={styles.container}>
        
        <div className="flex-between mb-xl">
          <div>
            <h1 style={{ fontSize: '2.5rem', color: 'var(--danger)' }}>Admin Control</h1>
            <p>Platform monitoring and user management.</p>
          </div>
          <div className="badge" style={{ background: 'rgba(255,71,87,0.1)', color: 'var(--danger)', padding: '10px 20px', fontSize: '1rem' }}>
            <FiShield style={{ marginRight: '8px' }} /> Superadmin Access
          </div>
        </div>

        {/* Platform Stats */}
        {stats && (
           <div className="grid-4 mb-xl">
             <div className="stat-card">
               <div className="stat-icon" style={{ background: 'rgba(108,99,255,0.1)', color: 'var(--primary-light)' }}><FiUsers /></div>
               <div>
                 <div className="stat-value">{stats.totalUsers}</div>
                 <div className="stat-label">Total Users</div>
               </div>
             </div>
             <div className="stat-card">
               <div className="stat-icon" style={{ background: 'rgba(46,213,115,0.1)', color: 'var(--success)' }}><FiActivity /></div>
               <div>
                 <div className="stat-value">{stats.activeUsers}</div>
                 <div className="stat-label">Active Accounts</div>
               </div>
             </div>
             <div className="stat-card">
               <div className="stat-icon" style={{ background: 'rgba(255,165,2,0.1)', color: 'var(--warning)' }}><FiFileText /></div>
               <div>
                 <div className="stat-value">{stats.totalPlans}</div>
                 <div className="stat-label">Generated Plans</div>
               </div>
             </div>
             <div className="stat-card">
               <div className="stat-icon" style={{ background: 'rgba(0,212,170,0.1)', color: 'var(--accent)' }}><FiUsers /></div>
               <div>
                 <div className="stat-value">+{stats.newUsersThisWeek}</div>
                 <div className="stat-label">New This Week</div>
               </div>
             </div>
           </div>
        )}

        {/* User Management Table */}
        <div className="card glass">
           <h3 className="mb-md">User Management</h3>
           <div style={{ overflowX: 'auto' }}>
              <table style={styles.table}>
                 <thead>
                    <tr>
                       <th style={styles.th}>Name</th>
                       <th style={styles.th}>Email</th>
                       <th style={styles.th}>Role</th>
                       <th style={styles.th}>Profile Setup</th>
                       <th style={styles.th}>Status</th>
                       <th style={styles.th}>Actions</th>
                    </tr>
                 </thead>
                 <tbody>
                    {users.map((user) => (
                       <tr key={user._id} style={styles.tr}>
                          <td style={styles.td}>
                             <div style={{ fontWeight: 'bold', color: 'white' }}>{user.name}</div>
                             <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Created: {new Date(user.createdAt).toLocaleDateString()}</div>
                          </td>
                          <td style={styles.td}>{user.email}</td>
                          <td style={styles.td}>
                             <select 
                                className="form-control" 
                                style={{ padding: '6px 10px', width: 'auto', background: 'var(--bg-card)' }}
                                value={user.role}
                                onChange={(e) => handleRoleChange(user._id, e.target.value)}
                             >
                                <option value="user">User</option>
                                <option value="admin">Admin</option>
                                <option value="trainer">Trainer</option>
                             </select>
                          </td>
                          <td style={styles.td}>
                             {user.isProfileComplete ? <span className="badge badge-success">Complete</span> : <span className="badge badge-warning">Pending</span>}
                          </td>
                          <td style={styles.td}>
                             <button
                                onClick={() => handleToggleActive(user._id)} 
                                className={`badge ${user.isActive ? 'badge-primary' : 'badge-danger'}`}
                                style={{ cursor: 'pointer', border: 'none' }}
                             >
                                {user.isActive ? 'Active' : 'Suspended'}
                             </button>
                          </td>
                          <td style={styles.td}>
                             <button 
                               className="btn btn-secondary btn-sm" 
                               style={{ borderColor: 'var(--danger)', color: 'var(--danger)' }}
                               onClick={() => handleDeleteUser(user._id)}
                             >
                                Delete
                             </button>
                          </td>
                       </tr>
                    ))}
                 </tbody>
              </table>
           </div>
        </div>

      </div>
    </>
  );
}

const styles = {
  container: {
    maxWidth: '1200px',
    margin: '0 auto',
    padding: '40px 20px',
  },
  table: {
    width: '100%',
    borderCollapse: 'collapse',
    textAlign: 'left',
  },
  th: {
    padding: '16px',
    borderBottom: '1px solid var(--border-subtle)',
    color: 'var(--text-secondary)',
    textTransform: 'uppercase',
    fontSize: '0.8rem',
    fontWeight: 600,
  },
  tr: {
    borderBottom: '1px solid rgba(255,255,255,0.05)',
    transition: 'background 0.2s',
  },
  td: {
    padding: '16px',
    verticalAlign: 'middle',
  }
};
