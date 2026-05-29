import React, { useMemo } from 'react';
import * as Icons from 'lucide-react';
import { useQuiz } from '../context/QuizContext';
import { ALL_ACHIEVEMENTS, getProgress } from '../utils/achievements';

export default function Achievements() {
  const { stats, setGameState } = useQuiz();

  const achievementsWithProgress = useMemo(() => {
    return ALL_ACHIEVEMENTS.map(a => {
      const isUnlocked = a.check(stats);
      const progress = isUnlocked ? 1 : getProgress(a, stats);
      return { ...a, isUnlocked, progress };
    });
  }, [stats]);

  const unlockedCount = achievementsWithProgress.filter(a => a.isUnlocked).length;

  return (
    <div style={{ minHeight: '100vh', padding: '24px 20px 60px', maxWidth: 900, margin: '0 auto' }}>
      {/* Header */}
      <button onClick={() => setGameState('DASHBOARD')} className="btn-ghost" style={{ marginBottom: 12, padding: '6px 14px', fontSize: '0.78rem' }}>
        <Icons.ArrowLeft size={14} /> Back
      </button>
      <div style={{ textAlign: 'center', marginBottom: 32 }}>
        <h1 style={{ fontFamily: 'var(--font-display)', fontWeight: 900, fontSize: '2.2rem', color: 'var(--text)' }}>
          🎖️ <span style={{ color: 'var(--primary)' }}>Achievements</span>
        </h1>
        <p style={{ color: 'var(--text-muted)', marginTop: 6, fontSize: '0.9rem' }}>
          Unlocked: <strong style={{ color: 'var(--text)' }}>{unlockedCount} / {ALL_ACHIEVEMENTS.length}</strong>
        </p>
      </div>

      {/* Grid */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))', gap: 16 }}>
        {achievementsWithProgress.map(a => (
          <div key={a.id} className={`glass ${a.isUnlocked ? 'glass-bright animate-scale-in' : ''}`} style={{
            borderRadius: 'var(--radius-lg)', padding: '20px', border: '1px solid var(--border)',
            display: 'flex', flexDirection: 'column', gap: 12,
            opacity: a.isUnlocked ? 1 : 0.6,
            background: a.isUnlocked ? 'var(--primary-bg)' : 'var(--surface-2)',
            transition: 'all 0.3s',
            position: 'relative', overflow: 'hidden'
          }}>
            {!a.isUnlocked && (
              <Icons.Lock size={48} style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)', opacity: 0.05, color: 'var(--text)' }} />
            )}
            
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <div style={{ fontSize: '2rem', filter: a.isUnlocked ? 'none' : 'grayscale(100%)' }}>
                {a.emoji}
              </div>
              <div style={{ background: 'var(--gold-bg)', color: 'var(--gold)', padding: '4px 10px', borderRadius: 99, fontSize: '0.75rem', fontWeight: 800, border: '1px solid var(--gold)30' }}>
                +{a.xpReward} XP
              </div>
            </div>
            
            <div>
              <h3 style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: '1.1rem', color: 'var(--text)', marginBottom: 4 }}>
                {a.title}
              </h3>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.8rem', lineHeight: 1.4 }}>
                {a.description}
              </p>
            </div>

            <div style={{ marginTop: 'auto', paddingTop: 12 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 4, fontSize: '0.7rem', color: 'var(--text-muted)', fontWeight: 700 }}>
                <span>Progress</span>
                <span>{Math.floor(a.progress * 100)}%</span>
              </div>
              <div style={{ height: 6, background: 'var(--input-bg)', borderRadius: 99, overflow: 'hidden' }}>
                <div style={{ height: '100%', width: `${a.progress * 100}%`, background: a.isUnlocked ? 'var(--success)' : 'var(--primary)', borderRadius: 99, transition: 'width 1s ease-out' }} />
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
