import React, { useEffect, useRef } from 'react';
import * as Icons from 'lucide-react';
import { useQuiz } from '../context/QuizContext';
import { launchConfetti } from '../utils/confetti';

const PLAYER_COLORS = [
  { primary: '#6366f1', bg: 'rgba(99,102,241,0.14)',  glow: 'rgba(99,102,241,0.5)'  },
  { primary: '#06b6d4', bg: 'rgba(6,182,212,0.14)',   glow: 'rgba(6,182,212,0.5)'   },
  { primary: '#ec4899', bg: 'rgba(236,72,153,0.14)',  glow: 'rgba(236,72,153,0.5)'  },
  { primary: '#f59e0b', bg: 'rgba(245,158,11,0.14)',  glow: 'rgba(245,158,11,0.5)'  },
];

const RANK_META = [
  { crown: '🥇', label: '1st Place', size: 130, height: 100 },
  { crown: '🥈', label: '2nd Place', size: 110, height: 70  },
  { crown: '🥉', label: '3rd Place', size: 95,  height: 50  },
  { crown: '4️⃣', label: '4th Place', size: 85,  height: 35  },
];

export default function BattleResult() {
  const { battlePlayers, battleScores, battleQuiz, exitBattle, startBattle } = useQuiz();
  const canvasRef = useRef(null);

  if (!battlePlayers || battlePlayers.length === 0) return null;

  // Sort by score descending
  const ranked = battlePlayers
    .map((p, i) => ({ ...p, score: battleScores[i] || 0, originalIdx: i }))
    .sort((a, b) => b.score - a.score);

  const winner = ranked[0];
  const totalQs = battleQuiz?.questions?.length || 0;

  useEffect(() => {
    if (canvasRef.current) {
      const stop = launchConfetti(canvasRef.current);
      return () => stop?.();
    }
  }, []);

  const handleRematch = () => {
    if (battleQuiz && battlePlayers.length > 0) {
      startBattle(battleQuiz.id, battlePlayers);
    }
  };

  return (
    <div style={{ minHeight: '100vh', fontFamily: 'Inter, sans-serif', display: 'flex', flexDirection: 'column' }}>
      <canvas ref={canvasRef} style={{ position: 'fixed', inset: 0, pointerEvents: 'none', zIndex: 50, width: '100%', height: '100%' }} />

      <div style={{ maxWidth: 900, margin: '0 auto', width: '100%', padding: '40px 32px', display: 'flex', flexDirection: 'column', gap: 32 }}>

        {/* Header */}
        <div className="animate-fade-in-up" style={{ textAlign: 'center' }}>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.78rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.8px', marginBottom: 8 }}>⚔️ Battle Complete</p>
          <h1 style={{ fontFamily: 'var(--font-display)', fontWeight: 900, fontSize: '2.8rem', color: 'var(--text)', lineHeight: 1 }}>
            <span className="neon-text">Winner!</span>
          </h1>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 12, marginTop: 14 }}>
            <span style={{ fontSize: '3rem', filter: 'drop-shadow(0 0 18px rgba(245,158,11,0.8))', animation: 'floatY 2s ease-in-out infinite' }}>{winner.avatar}</span>
            <div>
              <div style={{ fontFamily: 'var(--font-display)', fontWeight: 900, fontSize: '1.6rem', color: 'var(--text)' }}>{winner.name}</div>
              <div style={{ color: '#f59e0b', fontWeight: 700, fontSize: '0.9rem' }}>🏆 {winner.score.toLocaleString()} XP</div>
            </div>
          </div>
        </div>

        {/* Podium */}
        <div className="animate-fade-in-up anim-delay-1" style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'center', gap: 16, padding: '0 20px' }}>
          {/* Render in podium order: 2nd, 1st, 3rd, 4th */}
          {[1, 0, 2, 3].filter(i => i < ranked.length).map((rankIdx) => {
            const player = ranked[rankIdx];
            const meta   = RANK_META[rankIdx];
            const col    = PLAYER_COLORS[player.originalIdx];
            const isWinner = rankIdx === 0;

            return (
              <div
                key={rankIdx}
                className="animate-bounce-in"
                style={{
                  display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8,
                  animationDelay: `${rankIdx * 0.15}s`,
                  flex: isWinner ? '0 0 200px' : '0 0 160px',
                }}
              >
                {/* Avatar bubble */}
                <div
                  style={{
                    width: meta.size, height: meta.size, borderRadius: '50%',
                    background: `radial-gradient(circle at 35% 35%, ${col.primary}40, ${col.primary}20)`,
                    border: `3px solid ${col.primary}`,
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    fontSize: meta.size * 0.45,
                    boxShadow: `0 0 ${isWinner ? 40 : 24}px ${col.glow}`,
                    animation: isWinner ? 'pulseGlow 2s ease-in-out infinite' : 'none',
                    position: 'relative',
                  }}
                >
                  {player.avatar}
                  {/* Rank crown */}
                  <div style={{ position: 'absolute', top: -12, right: -8, fontSize: '1.4rem', filter: 'drop-shadow(0 0 8px rgba(245,158,11,0.8))' }}>
                    {meta.crown}
                  </div>
                </div>

                {/* Name + score */}
                <div style={{ textAlign: 'center' }}>
                  <div style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: isWinner ? '1.1rem' : '0.95rem', color: 'var(--text)' }}>{player.name}</div>
                  <div style={{ color: col.primary, fontWeight: 900, fontSize: isWinner ? '1.3rem' : '1.05rem', fontFamily: 'var(--font-display)' }}>{player.score.toLocaleString()}</div>
                  <div style={{ color: 'var(--text-muted)', fontSize: '0.7rem', fontWeight: 600 }}>XP</div>
                </div>

                {/* Podium block */}
                <div
                  style={{
                    width: '100%', height: meta.height, borderRadius: '12px 12px 0 0',
                    background: `linear-gradient(to top, ${col.primary}20, ${col.primary}10)`,
                    border: `1px solid ${col.primary}30`,
                    borderBottom: 'none',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    fontSize: '1.8rem', fontWeight: 900, fontFamily: 'var(--font-display)',
                    color: col.primary + '60',
                  }}
                >
                  {rankIdx + 1}
                </div>
              </div>
            );
          })}
        </div>

        {/* Stats table */}
        <div className="glass animate-fade-in-up anim-delay-2" style={{ borderRadius: 22, overflow: 'hidden', border: '1px solid rgba(255,255,255,0.08)' }}>
          <div style={{ padding: '18px 24px', borderBottom: '1px solid rgba(255,255,255,0.06)', display: 'flex', alignItems: 'center', gap: 10 }}>
            <Icons.BarChart3 size={18} style={{ color: '#6366f1' }} />
            <h3 style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: '1rem', color: 'var(--text)' }}>Full Scoreboard</h3>
          </div>
          <div>
            {ranked.map((player, i) => {
              const col  = PLAYER_COLORS[player.originalIdx];
              const pct  = totalQs > 0 ? Math.round((player.score / (totalQs * 160)) * 100) : 0;
              return (
                <div
                  key={i}
                  style={{
                    display: 'flex', alignItems: 'center', gap: 16, padding: '16px 24px',
                    borderBottom: i < ranked.length - 1 ? '1px solid rgba(255,255,255,0.04)' : 'none',
                    background: i === 0 ? `${col.primary}06` : 'transparent',
                  }}
                >
                  <div style={{ fontFamily: 'var(--font-display)', fontWeight: 900, fontSize: '1.5rem', color: col.primary, width: 36, flexShrink: 0, textAlign: 'center' }}>
                    {RANK_META[i]?.crown}
                  </div>
                  <span style={{ fontSize: '1.8rem', flexShrink: 0 }}>{player.avatar}</span>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ fontWeight: 700, color: 'var(--text)', fontSize: '0.95rem', marginBottom: 4 }}>{player.name}</div>
                    <div style={{ height: 6, background: 'rgba(255,255,255,0.06)', borderRadius: 99, overflow: 'hidden' }}>
                      <div style={{ height: '100%', width: `${Math.max(4, pct)}%`, background: col.primary, borderRadius: 99, transition: 'width 1s cubic-bezier(0.16,1,0.3,1)', boxShadow: `0 0 8px ${col.glow}` }} />
                    </div>
                  </div>
                  <div style={{ textAlign: 'right', flexShrink: 0 }}>
                    <div style={{ fontFamily: 'var(--font-display)', fontWeight: 900, fontSize: '1.2rem', color: col.primary }}>{player.score.toLocaleString()}</div>
                    <div style={{ color: 'var(--text-muted)', fontSize: '0.72rem' }}>XP</div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Actions */}
        <div className="animate-fade-in-up anim-delay-3" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 16 }}>
          <button
            onClick={exitBattle}
            style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '13px 28px', borderRadius: 14, background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.09)', color: 'var(--text-2)', fontWeight: 700, fontSize: '0.9rem', cursor: 'pointer', fontFamily: 'Inter,sans-serif', transition: 'all 0.2s' }}
          >
            <Icons.Home size={17} /> Dashboard
          </button>
          <button
            onClick={handleRematch}
            style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '13px 36px', borderRadius: 14, background: 'linear-gradient(135deg,#f43f5e,#f59e0b)', color: 'var(--text)', fontWeight: 800, fontSize: '0.95rem', cursor: 'pointer', border: 'none', boxShadow: '0 6px 24px rgba(244,63,94,0.4)', fontFamily: 'var(--font-display)', transition: 'all 0.2s' }}
          >
            <Icons.RotateCcw size={18} /> ⚔️ Rematch!
          </button>
        </div>

      </div>
    </div>
  );
}
