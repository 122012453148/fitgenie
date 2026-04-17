import { createContext, useContext, useState, useEffect } from 'react';
import { authAPI } from '../api/api';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user,    setUser]    = useState(null);
  const [loading, setLoading] = useState(true);

  // ─── Load user from localStorage on mount ───────────────────────────────
  useEffect(() => {
    const storedUser  = localStorage.getItem('fitgenie_user');
    const storedToken = localStorage.getItem('fitgenie_token');

    if (storedUser && storedToken) {
      setUser(JSON.parse(storedUser));
    }
    setLoading(false);
  }, []);

  // ─── Register ────────────────────────────────────────────────────────────
  const register = async (formData) => {
    const { data } = await authAPI.register(formData);
    localStorage.setItem('fitgenie_token', data.token);
    localStorage.setItem('fitgenie_user',  JSON.stringify(data.user));
    setUser(data.user);
    return data;
  };

  // ─── Login ───────────────────────────────────────────────────────────────
  const login = async (formData) => {
    const { data } = await authAPI.login(formData);
    localStorage.setItem('fitgenie_token', data.token);
    localStorage.setItem('fitgenie_user',  JSON.stringify(data.user));
    setUser(data.user);
    return data;
  };

  // ─── Logout ──────────────────────────────────────────────────────────────
  const logout = () => {
    localStorage.removeItem('fitgenie_token');
    localStorage.removeItem('fitgenie_user');
    setUser(null);
  };

  // ─── Update local user state (e.g., after profile completion) ────────────
  const updateUser = (updatedFields) => {
    const updated = { ...user, ...updatedFields };
    setUser(updated);
    localStorage.setItem('fitgenie_user', JSON.stringify(updated));
  };

  return (
    <AuthContext.Provider value={{ user, loading, register, login, logout, updateUser }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used inside AuthProvider');
  return ctx;
};
