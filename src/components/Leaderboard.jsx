import React, { useState, useMemo } from 'react';
import * as Icons from 'lucide-react';
import { useQuiz } from '../context/QuizContext';

const PODIUM_COLORS = ['#f59e0b', '#94a3b8', '#cd7f32']; // Gold, Silver, Bronze
const PODIUM_EMOJI = ['🥇', '🥈', '🥉'];

export default function Leaderboard() {
  const { stats, setGameState } = useQuiz();
  const [tab, setTab] = useState('global'); // global | personal

  // Mock leaderboard from stats + generated entries
  const leaderboard = useMemo(() => {
    const entries = [
      { rank: 1, name: 'QuizMaster Pro', xp: 12500, streak: 15, games: 48, avatar: '👑' },
      { rank: 2, name: 'BrainStorm', xp: 10200, streak: 12, games: 41, avatar: '🧠' },
      { rank: 3, name: 'SpeedDemon', xp: 8900, streak: 10, games: 35, avatar: '⚡' },
      { rank: 4, name: 'QuizNinja', xp: 7600, streak: 9, games: 30, avatar: '🥷' },
      { rank: 5, name: 'StarPlayer', xp: 6400, streak: 8, games: 27, avatar: '⭐' },
      { rank: 6, name: 'Champion', xp: 5200, streak: 7, games: 22, avatar: '🏆' },
      { rank: 7, name: 'Achiever', xp: 4100, streak: 6, games: 18, avatar: '🎯' },
      { rank: 8, name: 'RookieStar', xp: 3000, streak: 5, games: 14, avatar: '🌟' },
    ];
    // Insert current user
    const myXP = stats?.totalXP || 0;
    const myEntry = { rank: 0, name: 'You', xp: myXP, streak: stats?.bestStreak || 0, games: stats?.completedQuizzes || 0, avatar: '🦋', isMe: true };
    entries.push(myEntry);
    entries.sort((a, b) => b.xp - a.xp);
    entries.forEach((e, i) => { e.rank = i + 1; });
    return entries;
  }, [stats]);

  return (
    <div style={{ minHeight: '100vh', padding: '24px 20px 60px', maxWidth: 700, margin: '0 auto' }}>
      {/* Header */}
      <button onClick={() => setGameState('DASHBOARD')} className="btn-ghost" style={{ marginBottom: 12, padding: '6px 14px', fontSize: '0.78rem' }}>
        <Icons.ArrowLeft size={14} /> Back
      </button>
      <div style={{ textAlign: 'center', marginBottom: 32 }}>
        <h1 style={{ fontFamily: 'var(--font-display)', fontWeight: 900, fontSize: '2.2rem', color: 'var(--text)' }}>
          🏆 <span style={{ color: 'var(--gold)' }}>Leaderboard</span>
        </h1>
        <p style={{ color: 'var(--text-muted)', marginTop: 6 }}>Top players ranked by XP</p>
      </div>

      {/* Podium - Top 3 */}
      <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'flex-end', gap: 12, marginBottom: 32 }}>
        {[1, 0, 2].map(idx => {
          const entry = leaderboard[idx];
          if (!entry) return null;
          const heights = [140, 170, 120];
          return (
            <div key={idx} className="glass" style={{
              width: idx === 0 ? 120 : 100, height: heights[idx], borderRadius: 'var(--radius-lg)',
              display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 6,
              border: `2px solid ${PODIUM_COLORS[idx]}40`, padding: '14px 8px',
              background: entry.isMe ? 'var(--primary-bg)' : undefined,
              boxShadow: idx === 0 ? `0 0 30px ${PODIUM_COLORS[0]}30` : undefined,
              transition: 'transform 0.3s', cursor: 'default',
            }}>
              <div style={{ fontSize: '1.8rem' }}>{PODIUM_EMOJI[idx]}</div>
              <div style={{ fontSize: '1.5rem' }}>{entry.avatar}</div>
              <div style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: '0.82rem', color: entry.isMe ? 'var(--primary)' : 'var(--text)', textAlign: 'center' }}>{entry.name}</div>
              <div style={{ fontWeight: 900, fontSize: '0.9rem', color: PODIUM_COLORS[idx] }}>{entry.xp.toLocaleString()} XP</div>
            </div>
          );
        })}
      </div>

      {/* Full List */}
      <div className="glass" style={{ borderRadius: 'var(--radius-xl)', border: '1px solid var(--border)', overflow: 'hidden' }}>
        <div style={{ padding: '16px 20px', borderBottom: '1px solid var(--border)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <h3 style={{ fontFamily: 'var(--font-display)', fontWeight: 800, color: 'var(--text)', fontSize: '1rem' }}>All Rankings</h3>
          <span style={{ color: 'var(--text-muted)', fontSize: '0.78rem' }}>{leaderboard.length} players</span>
        </div>
        {leaderboard.map(entry => (
          <div key={entry.rank} style={{
            display: 'flex', alignItems: 'center', gap: 14, padding: '14px 20px',
            borderBottom: '1px solid var(--border)',
            background: entry.isMe ? 'var(--primary-bg)' : 'transparent',
            transition: 'background 0.2s',
          }}>
            <div style={{ width: 32, fontFamily: 'var(--font-display)', fontWeight: 900, fontSize: '1.1rem', color: entry.rank <= 3 ? PODIUM_COLORS[entry.rank - 1] : 'var(--text-muted)', textAlign: 'center', flexShrink: 0 }}>
              {entry.rank <= 3 ? PODIUM_EMOJI[entry.rank - 1] : `#${entry.rank}`}
            </div>
            <div style={{ width: 40, height: 40, borderRadius: '50%', background: 'var(--surface-2)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.3rem', flexShrink: 0, border: entry.isMe ? '2px solid var(--primary)' : '1px solid var(--border)' }}>
              {entry.avatar}
            </div>
            <div style={{ flex: 1 }}>
              <div style={{ fontWeight: 700, color: entry.isMe ? 'var(--primary)' : 'var(--text)', fontSize: '0.9rem' }}>
                {entry.name} {entry.isMe && <span style={{ fontSize: '0.7rem', background: 'var(--primary)', color: '#fff', padding: '2px 8px', borderRadius: 99, marginLeft: 6 }}>YOU</span>}
              </div>
              <div style={{ display: 'flex', gap: 12, marginTop: 2 }}>
                <span style={{ color: 'var(--text-muted)', fontSize: '0.75rem' }}>🔥 {entry.streak} streak</span>
                <span style={{ color: 'var(--text-muted)', fontSize: '0.75rem' }}>🎮 {entry.games} games</span>
              </div>
            </div>
            <div style={{ fontFamily: 'var(--font-display)', fontWeight: 900, fontSize: '1rem', color: 'var(--gold)' }}>
              {entry.xp.toLocaleString()}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
