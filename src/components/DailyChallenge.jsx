import React, { useState, useEffect, useMemo } from 'react';
import * as Icons from 'lucide-react';
import { useQuiz } from '../context/QuizContext';

export default function DailyChallenge() {
  const { quizzes, selectQuiz, setGameState } = useQuiz();
  const [timeLeft, setTimeLeft] = useState('');

  // Daily quiz changes every 24 hours based on UTC time
  const dailyQuiz = useMemo(() => {
    if (!quizzes.length) return null;
    const dayIndex = Math.floor(Date.now() / 86400000);
    return quizzes[dayIndex % quizzes.length];
  }, [quizzes]);

  const [dailyStreak] = useState(() => {
    return parseInt(localStorage.getItem('qm_daily_streak') || '0', 10);
  });

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      const tomorrow = new Date(now);
      tomorrow.setUTCHours(24, 0, 0, 0);
      const diff = tomorrow.getTime() - now.getTime();
      
      const h = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
      const m = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
      const s = Math.floor((diff % (1000 * 60)) / 1000);
      
      setTimeLeft(`${h.toString().padStart(2, '0')}:${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`);
    };
    
    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div style={{ minHeight: '100vh', padding: '24px 20px 60px', maxWidth: 800, margin: '0 auto' }}>
      <button onClick={() => setGameState('DASHBOARD')} className="btn-ghost" style={{ marginBottom: 24, padding: '6px 14px', fontSize: '0.78rem' }}>
        <Icons.ArrowLeft size={14} /> Back
      </button>

      <div className="glass-bright animate-scale-in" style={{ borderRadius: 'var(--radius-xl)', border: '2px solid var(--primary)', overflow: 'hidden', position: 'relative' }}>
        
        {/* Banner */}
        <div style={{ background: 'linear-gradient(135deg, var(--primary) 0%, var(--gold) 100%)', padding: '32px 20px', textAlign: 'center', color: '#fff' }}>
          <div style={{ fontSize: '3.5rem', marginBottom: 12, filter: 'drop-shadow(0 4px 12px rgba(0,0,0,0.2))' }}>🌟</div>
          <h1 style={{ fontFamily: 'var(--font-display)', fontWeight: 900, fontSize: '2.5rem', margin: 0, textShadow: '0 2px 4px rgba(0,0,0,0.2)' }}>
            Daily Challenge
          </h1>
          <p style={{ opacity: 0.9, marginTop: 8, fontSize: '1.1rem', fontWeight: 600 }}>Test your knowledge and earn double XP!</p>
        </div>

        {/* Content */}
        <div style={{ padding: '32px 24px', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 24, textAlign: 'center' }}>
          
          <div style={{ display: 'flex', gap: 24, flexWrap: 'wrap', justifyContent: 'center' }}>
            <div style={{ background: 'var(--surface-2)', padding: '16px 24px', borderRadius: 'var(--radius-lg)', border: '1px solid var(--border)' }}>
              <div style={{ color: 'var(--text-muted)', fontSize: '0.8rem', fontWeight: 700, textTransform: 'uppercase', marginBottom: 4 }}>Time Remaining</div>
              <div style={{ fontFamily: 'var(--font-display)', fontWeight: 900, fontSize: '1.8rem', color: 'var(--primary)' }}>{timeLeft}</div>
            </div>
            
            <div style={{ background: 'var(--surface-2)', padding: '16px 24px', borderRadius: 'var(--radius-lg)', border: '1px solid var(--border)' }}>
              <div style={{ color: 'var(--text-muted)', fontSize: '0.8rem', fontWeight: 700, textTransform: 'uppercase', marginBottom: 4 }}>Current Streak</div>
              <div style={{ fontFamily: 'var(--font-display)', fontWeight: 900, fontSize: '1.8rem', color: 'var(--gold)' }}>🔥 {dailyStreak} days</div>
            </div>
          </div>

          {dailyQuiz ? (
            <div style={{ width: '100%', maxWidth: 400, background: 'var(--surface-2)', padding: '24px', borderRadius: 'var(--radius-lg)', border: '1px solid var(--border)', display: 'flex', flexDirection: 'column', gap: 16 }}>
              <div style={{ fontSize: '2.5rem' }}>{dailyQuiz.icon || '📝'}</div>
              <div>
                <h3 style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: '1.3rem', color: 'var(--text)' }}>{dailyQuiz.title}</h3>
                <p style={{ color: 'var(--primary)', fontSize: '0.85rem', fontWeight: 700, marginTop: 4, textTransform: 'uppercase' }}>{dailyQuiz.category || 'General'}</p>
              </div>
              
              <div style={{ display: 'flex', justifyContent: 'center', gap: 16, color: 'var(--text-muted)', fontSize: '0.85rem' }}>
                <span><Icons.HelpCircle size={14} style={{ display: 'inline', verticalAlign: 'middle', marginRight: 4 }}/> {dailyQuiz.questions?.length || 0} Qs</span>
                <span><Icons.Clock size={14} style={{ display: 'inline', verticalAlign: 'middle', marginRight: 4 }}/> {dailyQuiz.timePerQuestion || 15}s / Q</span>
              </div>

              <button className="btn-primary" onClick={() => selectQuiz(dailyQuiz)} style={{ padding: '14px', fontSize: '1.1rem', fontWeight: 800, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8, marginTop: 8 }}>
                <Icons.Play size={20} /> Play Now & Get 2x XP
              </button>
            </div>
          ) : (
            <p style={{ color: 'var(--text-muted)' }}>No quizzes available for the daily challenge.</p>
          )}
        </div>
      </div>
    </div>
  );
}
