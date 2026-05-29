import React, { useState } from 'react';
import { useQuiz } from '../context/QuizContext';
import * as Icons from 'lucide-react';

const AVATARS = ['🦁','🐯','🦊','🐺','🦅','🐉','🤖','👾','🎭','🧙','⚡','🔥','💎','🌙','🚀'];
const COLORS  = [
  { bg: 'rgba(99,102,241,0.15)', border: '#6366f1', glow: 'rgba(99,102,241,0.4)' },
  { bg: 'rgba(6,182,212,0.15)',  border: '#06b6d4', glow: 'rgba(6,182,212,0.4)'  },
  { bg: 'rgba(236,72,153,0.15)', border: '#ec4899', glow: 'rgba(236,72,153,0.4)' },
  { bg: 'rgba(245,158,11,0.15)', border: '#f59e0b', glow: 'rgba(245,158,11,0.4)' },
];

export default function BattleLobby() {
  const { quizzes, startBattle, setGameState } = useQuiz();
  const [mode,        setMode]       = useState(2);
  const [selectedQuiz,setSelectedQuiz] = useState(quizzes[0]?.id || '');
  const [players,     setPlayers]    = useState([
    { name: 'Player 1', avatar: '🦁', ready: false },
    { name: 'Player 2', avatar: '🐯', ready: false },
    { name: 'Player 3', avatar: '🦊', ready: false },
    { name: 'Player 4', avatar: '🐺', ready: false },
  ]);

  const activePlayers = players.slice(0, mode);
  const allReady      = activePlayers.every(p => p.ready && p.name.trim());

  const updatePlayer = (idx, field, val) => {
    setPlayers(prev => {
      const next = [...prev];
      next[idx] = { ...next[idx], [field]: val };
      return next;
    });
  };

  const handleStart = () => {
    if (!allReady || !selectedQuiz) return;
    startBattle(selectedQuiz, activePlayers);
  };

  return (
    <div style={{ minHeight: '100vh', fontFamily: 'Inter, sans-serif', display: 'flex', flexDirection: 'column' }}>

      {/* Header */}
      <header className="glass" style={{ padding: '16px 40px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', borderBottom: '1px solid rgba(255,255,255,0.06)', position: 'sticky', top: 0, zIndex: 40 }}>
        <button onClick={() => setGameState('DASHBOARD')} style={btnGhost}>
          <Icons.ArrowLeft size={16} /> Back
        </button>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <span style={{ fontSize: '1.4rem' }}>⚔️</span>
          <h1 style={{ fontFamily: 'var(--font-display)', fontWeight: 900, fontSize: '1.4rem', color: 'var(--text)' }}>
            Battle <span className="neon-text">Arena</span>
          </h1>
        </div>
        <div style={{ width: 80 }} />
      </header>

      <div style={{ flex: 1, maxWidth: 1100, margin: '0 auto', width: '100%', padding: '36px 32px', display: 'flex', flexDirection: 'column', gap: 32 }}>

        {/* Mode selector */}
        <div className="animate-fade-in-up" style={{ display: 'flex', flexDirection: 'column', gap: 12, alignItems: 'center' }}>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.82rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.8px' }}>Select Battle Mode</p>
          <div style={{ display: 'flex', gap: 14 }}>
            {[2, 4].map(n => (
              <button
                key={n}
                onClick={() => setMode(n)}
                style={{
                  padding: '14px 36px', borderRadius: 16, fontFamily: 'var(--font-display)', fontWeight: 800,
                  fontSize: '1.1rem', cursor: 'pointer', transition: 'all 0.25s cubic-bezier(0.16,1,0.3,1)',
                  background: mode === n ? 'linear-gradient(135deg,#6366f1,#06b6d4)' : 'rgba(255,255,255,0.04)',
                  border: `1px solid ${mode === n ? 'transparent' : 'rgba(255,255,255,0.09)'}`,
                  color: 'var(--text)',
                  boxShadow: mode === n ? '0 6px 24px rgba(99,102,241,0.4)' : 'none',
                  transform: mode === n ? 'scale(1.04)' : 'scale(1)',
                }}
              >
                {n === 2 ? '👥' : '👥👥'} {n} Players
              </button>
            ))}
          </div>
        </div>

        {/* Quiz picker */}
        <div className="animate-fade-in-up anim-delay-1 glass" style={{ borderRadius: 20, padding: '22px 28px', border: '1px solid rgba(255,255,255,0.08)' }}>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.78rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.6px', marginBottom: 14 }}>
            <Icons.BookOpen size={13} style={{ display: 'inline', marginRight: 6, color: '#6366f1' }} />
            Choose Quiz Arena
          </p>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: 10 }}>
            {quizzes.map(q => (
              <button
                key={q.id}
                onClick={() => setSelectedQuiz(q.id)}
                style={{
                  padding: '12px 16px', borderRadius: 13, textAlign: 'left', cursor: 'pointer',
                  background: selectedQuiz === q.id ? 'rgba(99,102,241,0.14)' : 'rgba(255,255,255,0.03)',
                  border: `1px solid ${selectedQuiz === q.id ? '#6366f1' : 'rgba(255,255,255,0.07)'}`,
                  color: 'var(--text)', transition: 'all 0.2s', fontFamily: 'Inter,sans-serif',
                }}
              >
                <div style={{ fontWeight: 700, fontSize: '0.85rem', marginBottom: 3 }}>{q.title}</div>
                <div style={{ color: 'var(--text-muted)', fontSize: '0.72rem' }}>{q.questions.length} Qs · {q.difficulty}</div>
              </button>
            ))}
          </div>
        </div>

        {/* Player cards */}
        <div className="animate-fade-in-up anim-delay-2" style={{ display: 'grid', gridTemplateColumns: `repeat(${mode}, 1fr)`, gap: 20 }}>
          {activePlayers.map((player, idx) => {
            const col = COLORS[idx];
            return (
              <div
                key={idx}
                className="glass"
                style={{ borderRadius: 22, padding: '26px 24px', border: `1px solid ${col.border}35`, display: 'flex', flexDirection: 'column', gap: 16, position: 'relative', overflow: 'hidden' }}
              >
                {/* Glow spot */}
                <div style={{ position: 'absolute', top: -20, right: -20, width: 80, height: 80, borderRadius: '50%', background: col.border, filter: 'blur(32px)', opacity: 0.1 }} />

                {/* Player number */}
                <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                  <div style={{ width: 28, height: 28, borderRadius: 8, background: col.bg, border: `1px solid ${col.border}50`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.72rem', fontWeight: 900, color: col.border }}>
                    P{idx + 1}
                  </div>
                  <span style={{ color: col.border, fontSize: '0.78rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.6px' }}>Player {idx + 1}</span>
                </div>

                {/* Avatar picker */}
                <div>
                  <p style={{ color: 'var(--text-muted)', fontSize: '0.72rem', fontWeight: 600, marginBottom: 8, textTransform: 'uppercase', letterSpacing: '0.5px' }}>Avatar</p>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                    {AVATARS.map(av => (
                      <button
                        key={av}
                        onClick={() => updatePlayer(idx, 'avatar', av)}
                        style={{
                          width: 36, height: 36, borderRadius: 9, fontSize: '1.2rem', cursor: 'pointer',
                          background: player.avatar === av ? col.bg : 'rgba(255,255,255,0.04)',
                          border: `1px solid ${player.avatar === av ? col.border : 'rgba(255,255,255,0.07)'}`,
                          transition: 'all 0.15s',
                          transform: player.avatar === av ? 'scale(1.15)' : 'scale(1)',
                          display: 'flex', alignItems: 'center', justifyContent: 'center',
                        }}
                      >
                        {av}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Name input */}
                <div>
                  <p style={{ color: 'var(--text-muted)', fontSize: '0.72rem', fontWeight: 600, marginBottom: 6, textTransform: 'uppercase', letterSpacing: '0.5px' }}>Name</p>
                  <input
                    value={player.name}
                    onChange={e => updatePlayer(idx, 'name', e.target.value)}
                    placeholder={`Player ${idx + 1}`}
                    maxLength={16}
                    style={{ width: '100%', padding: '10px 14px', borderRadius: 11, background: 'rgba(255,255,255,0.04)', border: `1px solid ${col.border}30`, color: 'var(--text)', fontSize: '0.9rem', fontWeight: 600, fontFamily: 'Inter,sans-serif', outline: 'none' }}
                    onFocus={e => e.target.style.borderColor = col.border}
                    onBlur={e => e.target.style.borderColor = `${col.border}30`}
                  />
                </div>

                {/* Ready toggle */}
                <button
                  onClick={() => updatePlayer(idx, 'ready', !player.ready)}
                  style={{
                    display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8,
                    padding: '12px', borderRadius: 13, fontWeight: 800, fontSize: '0.88rem', cursor: 'pointer',
                    background: player.ready ? col.bg : 'rgba(255,255,255,0.03)',
                    border: `1px solid ${player.ready ? col.border : 'rgba(255,255,255,0.09)'}`,
                    color: player.ready ? col.border : '#6b7280',
                    boxShadow: player.ready ? `0 0 18px ${col.glow}` : 'none',
                    transition: 'all 0.25s cubic-bezier(0.16,1,0.3,1)',
                    fontFamily: 'Inter,sans-serif',
                  }}
                >
                  {player.ready ? <><Icons.CheckCircle2 size={18} /> READY!</> : <><Icons.Circle size={18} /> Click to Ready</>}
                </button>
              </div>
            );
          })}
        </div>

        {/* Start button */}
        <div className="animate-fade-in-up anim-delay-3" style={{ display: 'flex', justifyContent: 'center' }}>
          <button
            onClick={handleStart}
            disabled={!allReady || !selectedQuiz}
            style={{
              display: 'flex', alignItems: 'center', gap: 12, padding: '18px 56px', borderRadius: 18,
              fontFamily: 'var(--font-display)', fontWeight: 900, fontSize: '1.25rem',
              background: allReady && selectedQuiz ? 'linear-gradient(135deg,#6366f1,#06b6d4)' : 'rgba(255,255,255,0.05)',
              color: allReady && selectedQuiz ? '#fff' : '#4b5563',
              border: 'none', cursor: allReady && selectedQuiz ? 'pointer' : 'not-allowed',
              boxShadow: allReady && selectedQuiz ? '0 8px 32px rgba(99,102,241,0.5)' : 'none',
              transition: 'all 0.3s cubic-bezier(0.16,1,0.3,1)',
              transform: allReady && selectedQuiz ? 'scale(1.02)' : 'scale(1)',
            }}
          >
            <Icons.Swords size={26} />
            {allReady && selectedQuiz ? '⚔️ Start Battle!' : `Waiting for all players to ready…`}
          </button>
        </div>

        {!allReady && (
          <p style={{ textAlign: 'center', color: '#4b5563', fontSize: '0.8rem' }}>
            All {mode} players must enter a name and click "Ready"
          </p>
        )}
      </div>
    </div>
  );
}

const btnGhost = {
  display: 'flex', alignItems: 'center', gap: 7, padding: '9px 18px', borderRadius: 11,
  background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)',
  color: 'var(--text-muted)', fontSize: '0.85rem', fontWeight: 600, cursor: 'pointer', fontFamily: 'Inter,sans-serif',
};
