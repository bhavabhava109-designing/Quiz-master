import React, { useState } from 'react';
import * as Icons from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export default function AuthModal({ onClose }) {
  const { login, register, loading, error, clearError } = useAuth();
  const [mode, setMode] = useState('login'); // login | register
  const [form, setForm] = useState({ username: '', email: '', password: '', confirmPassword: '' });
  const [localError, setLocalError] = useState('');
  const [success, setSuccess] = useState(false);

  const switchMode = (m) => { setMode(m); setLocalError(''); clearError(); };

  const handleChange = (e) => {
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));
    setLocalError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLocalError('');

    if (mode === 'register') {
      if (!form.username.trim()) return setLocalError('Username is required');
      if (form.username.trim().length < 3) return setLocalError('Username must be at least 3 characters');
      if (!form.email.trim()) return setLocalError('Email is required');
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) return setLocalError('Invalid email format');
      if (form.password.length < 6) return setLocalError('Password must be at least 6 characters');
      if (form.password !== form.confirmPassword) return setLocalError('Passwords do not match');

      try {
        await register(form.username.trim(), form.email.trim(), form.password);
        setSuccess(true);
        setTimeout(() => onClose?.(), 1200);
      } catch {}
    } else {
      if (!form.email.trim()) return setLocalError('Email is required');
      if (!form.password) return setLocalError('Password is required');

      try {
        await login(form.email.trim(), form.password);
        setSuccess(true);
        setTimeout(() => onClose?.(), 800);
      } catch {}
    }
  };

  const displayError = localError || error;

  return (
    <div style={{ position: 'fixed', inset: 0, background: 'var(--overlay)', backdropFilter: 'blur(16px)', zIndex: 2000, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 20 }}>
      <div className="glass-bright animate-scale-in" style={{ maxWidth: 440, width: '100%', borderRadius: 'var(--radius-xl)', padding: '36px 32px', border: '1px solid var(--border)', boxShadow: 'var(--shadow-lg)', position: 'relative' }}>

        {/* Close button */}
        <button onClick={onClose} style={{ position: 'absolute', top: 14, right: 14, background: 'var(--surface-2)', border: '1px solid var(--border)', borderRadius: 'var(--radius-sm)', color: 'var(--text-muted)', cursor: 'pointer', padding: '6px 8px', display: 'flex' }}>
          <Icons.X size={16} />
        </button>

        {/* Header */}
        <div style={{ textAlign: 'center', marginBottom: 28 }}>
          <div style={{ fontSize: '2.5rem', marginBottom: 8 }}>{mode === 'login' ? '👋' : '🚀'}</div>
          <h2 style={{ fontFamily: 'var(--font-display)', fontWeight: 900, fontSize: '1.6rem', color: 'var(--text)' }}>
            {success ? '✅ Success!' : mode === 'login' ? 'Welcome Back!' : 'Join QuizMaster'}
          </h2>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem', marginTop: 6 }}>
            {success ? 'Redirecting...' : mode === 'login' ? 'Login to track scores & compete' : 'Create an account to get started'}
          </p>
        </div>

        {!success && (
          <>
            {/* Tab switcher */}
            <div style={{ display: 'flex', background: 'var(--surface-2)', borderRadius: 'var(--radius)', padding: 4, marginBottom: 24, border: '1px solid var(--border)' }}>
              {['login', 'register'].map(m => (
                <button key={m} onClick={() => switchMode(m)} style={{
                  flex: 1, padding: '10px 0', borderRadius: 'var(--radius-sm)', border: 'none', cursor: 'pointer',
                  fontFamily: 'var(--font)', fontWeight: 700, fontSize: '0.85rem', transition: 'all 0.2s',
                  background: mode === m ? 'var(--primary)' : 'transparent',
                  color: mode === m ? '#fff' : 'var(--text-muted)',
                }}>
                  {m === 'login' ? '🔑 Login' : '✨ Register'}
                </button>
              ))}
            </div>

            {/* Error */}
            {displayError && (
              <div style={{ padding: '10px 14px', borderRadius: 'var(--radius-sm)', background: 'var(--danger-bg)', border: '1px solid var(--danger)', color: 'var(--danger)', fontSize: '0.82rem', fontWeight: 600, marginBottom: 16, display: 'flex', alignItems: 'center', gap: 8 }}>
                <Icons.AlertCircle size={16} /> {displayError}
              </div>
            )}

            {/* Form */}
            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
              {mode === 'register' && (
                <div>
                  <label style={{ display: 'block', color: 'var(--text-muted)', fontSize: '0.75rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.5px', marginBottom: 6 }}>Username</label>
                  <div style={{ position: 'relative' }}>
                    <Icons.User size={16} style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)', color: 'var(--text-faint)' }} />
                    <input name="username" value={form.username} onChange={handleChange} placeholder="Your username"
                      style={{ width: '100%', padding: '12px 12px 12px 38px', borderRadius: 'var(--radius)', border: '1px solid var(--input-border)', background: 'var(--input-bg)', color: 'var(--text)', fontFamily: 'var(--font)', fontSize: '0.9rem', outline: 'none', boxSizing: 'border-box' }} />
                  </div>
                </div>
              )}

              <div>
                <label style={{ display: 'block', color: 'var(--text-muted)', fontSize: '0.75rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.5px', marginBottom: 6 }}>Email</label>
                <div style={{ position: 'relative' }}>
                  <Icons.Mail size={16} style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)', color: 'var(--text-faint)' }} />
                  <input name="email" type="email" value={form.email} onChange={handleChange} placeholder="you@email.com"
                    style={{ width: '100%', padding: '12px 12px 12px 38px', borderRadius: 'var(--radius)', border: '1px solid var(--input-border)', background: 'var(--input-bg)', color: 'var(--text)', fontFamily: 'var(--font)', fontSize: '0.9rem', outline: 'none', boxSizing: 'border-box' }} />
                </div>
              </div>

              <div>
                <label style={{ display: 'block', color: 'var(--text-muted)', fontSize: '0.75rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.5px', marginBottom: 6 }}>Password</label>
                <div style={{ position: 'relative' }}>
                  <Icons.Lock size={16} style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)', color: 'var(--text-faint)' }} />
                  <input name="password" type="password" value={form.password} onChange={handleChange} placeholder="••••••••"
                    style={{ width: '100%', padding: '12px 12px 12px 38px', borderRadius: 'var(--radius)', border: '1px solid var(--input-border)', background: 'var(--input-bg)', color: 'var(--text)', fontFamily: 'var(--font)', fontSize: '0.9rem', outline: 'none', boxSizing: 'border-box' }} />
                </div>
              </div>

              {mode === 'register' && (
                <div>
                  <label style={{ display: 'block', color: 'var(--text-muted)', fontSize: '0.75rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.5px', marginBottom: 6 }}>Confirm Password</label>
                  <div style={{ position: 'relative' }}>
                    <Icons.ShieldCheck size={16} style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)', color: 'var(--text-faint)' }} />
                    <input name="confirmPassword" type="password" value={form.confirmPassword} onChange={handleChange} placeholder="••••••••"
                      style={{ width: '100%', padding: '12px 12px 12px 38px', borderRadius: 'var(--radius)', border: '1px solid var(--input-border)', background: 'var(--input-bg)', color: 'var(--text)', fontFamily: 'var(--font)', fontSize: '0.9rem', outline: 'none', boxSizing: 'border-box' }} />
                  </div>
                </div>
              )}

              <button type="submit" disabled={loading} className="btn-primary" style={{
                width: '100%', padding: '14px', marginTop: 8, fontSize: '0.95rem', fontWeight: 800,
                display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8,
                opacity: loading ? 0.7 : 1, cursor: loading ? 'wait' : 'pointer',
              }}>
                {loading ? (
                  <><Icons.Loader size={18} style={{ animation: 'spin 0.8s linear infinite' }} /> Processing...</>
                ) : mode === 'login' ? (
                  <><Icons.LogIn size={18} /> Sign In</>
                ) : (
                  <><Icons.UserPlus size={18} /> Create Account</>
                )}
              </button>
            </form>
          </>
        )}
      </div>
    </div>
  );
}
