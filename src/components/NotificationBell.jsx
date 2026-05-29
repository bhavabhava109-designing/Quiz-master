import React, { useState, useEffect } from 'react';
import * as Icons from 'lucide-react';

export default function NotificationBell() {
  const [open, setOpen] = useState(false);
  const [notifications, setNotifications] = useState(() => {
    try {
      const saved = localStorage.getItem('qm_notifications');
      if (saved) return JSON.parse(saved);
    } catch {}
    return [
      { id: 'welcome', text: 'Welcome to QuizMaster! Ready to test your brain?', time: new Date().toISOString(), read: false },
      { id: 'daily_tip', text: 'Complete daily challenges for bonus XP!', time: new Date().toISOString(), read: false }
    ];
  });

  useEffect(() => {
    localStorage.setItem('qm_notifications', JSON.stringify(notifications));
  }, [notifications]);

  const unreadCount = notifications.filter(n => !n.read).length;

  const markAllRead = () => {
    setNotifications(prev => prev.map(n => ({ ...n, read: true })));
  };

  const toggleOpen = () => setOpen(p => !p);

  return (
    <div style={{ position: 'relative' }}>
      <button onClick={toggleOpen} className="btn-ghost" style={{ position: 'relative', padding: 8, borderRadius: '50%' }}>
        <Icons.Bell size={20} color="var(--text)" />
        {unreadCount > 0 && (
          <div style={{ position: 'absolute', top: 6, right: 6, width: 8, height: 8, background: 'var(--danger)', borderRadius: '50%', border: '2px solid var(--surface-1)' }} />
        )}
      </button>

      {open && (
        <>
          <div onClick={() => setOpen(false)} style={{ position: 'fixed', inset: 0, zIndex: 900 }} />
          <div className="glass-bright animate-scale-in" style={{ position: 'absolute', top: '100%', right: 0, width: 320, marginTop: 8, borderRadius: 'var(--radius-lg)', border: '1px solid var(--border)', boxShadow: 'var(--shadow-lg)', zIndex: 1000, overflow: 'hidden' }}>
            <div style={{ padding: '14px 16px', borderBottom: '1px solid var(--border)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <h4 style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: '0.95rem', color: 'var(--text)' }}>Notifications</h4>
              {unreadCount > 0 && (
                <button onClick={markAllRead} style={{ background: 'none', border: 'none', color: 'var(--primary)', fontSize: '0.75rem', fontWeight: 700, cursor: 'pointer' }}>Mark all read</button>
              )}
            </div>
            
            <div style={{ maxHeight: 300, overflowY: 'auto' }}>
              {notifications.length === 0 ? (
                <div style={{ padding: '30px 20px', textAlign: 'center', color: 'var(--text-muted)', fontSize: '0.85rem' }}>No notifications yet!</div>
              ) : (
                notifications.map(n => (
                  <div key={n.id} style={{ padding: '14px 16px', borderBottom: '1px solid var(--border)', display: 'flex', gap: 12, background: n.read ? 'transparent' : 'var(--primary-bg)' }}>
                    <div style={{ width: 8, height: 8, borderRadius: '50%', background: n.read ? 'transparent' : 'var(--primary)', marginTop: 6, flexShrink: 0 }} />
                    <div>
                      <p style={{ color: 'var(--text)', fontSize: '0.85rem', lineHeight: 1.4 }}>{n.text}</p>
                      <span style={{ color: 'var(--text-faint)', fontSize: '0.7rem', marginTop: 4, display: 'block' }}>
                        {new Date(n.time).toLocaleDateString()}
                      </span>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        </>
      )}
    </div>
  );
}
