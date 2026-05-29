import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { authAPI } from '../services/api';

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    try { return JSON.parse(localStorage.getItem('qm_user')); } catch { return null; }
  });
  const [token, setToken] = useState(() => localStorage.getItem('qm_token') || null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const isLoggedIn = !!token && !!user;

  const clearError = () => setError(null);

  const login = useCallback(async (email, password) => {
    setLoading(true);
    setError(null);
    try {
      const data = await authAPI.login(email, password);
      if (data?.token) {
        setToken(data.token);
        setUser(data.user);
        return data.user;
      }
      throw new Error(data?.error || 'Login failed');
    } catch (err) {
      const msg = err.data?.error || err.message || 'Login failed';
      setError(msg);
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  const register = useCallback(async (username, email, password) => {
    setLoading(true);
    setError(null);
    try {
      const data = await authAPI.register(username, email, password);
      if (data?.token) {
        setToken(data.token);
        setUser(data.user);
        return data.user;
      }
      throw new Error(data?.error || 'Registration failed');
    } catch (err) {
      const msg = err.data?.error || err.message || 'Registration failed';
      setError(msg);
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  const logout = useCallback(() => {
    authAPI.logout();
    setToken(null);
    setUser(null);
    setError(null);
  }, []);

  const updateUser = useCallback((updates) => {
    setUser(prev => {
      const next = { ...prev, ...updates };
      localStorage.setItem('qm_user', JSON.stringify(next));
      return next;
    });
  }, []);

  return (
    <AuthContext.Provider value={{
      user, token, isLoggedIn, loading, error,
      login, register, logout, updateUser, clearError,
    }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used inside AuthProvider');
  return ctx;
}
