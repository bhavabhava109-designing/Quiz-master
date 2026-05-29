import React, { useState, useEffect } from 'react';
import * as Icons from 'lucide-react';

const PRIZES = [
  { emoji: '💎', label: '+500 XP Jackpot!',  color: '#06b6d4', xp: 500,  rarity: 'LEGENDARY' },
  { emoji: '👑', label: '+300 XP Royal Gift', color: '#f59e0b', xp: 300,  rarity: 'EPIC'      },
  { emoji: '⚡', label: '+150 XP Surge',      color: '#6366f1', xp: 150,  rarity: 'RARE'      },
  { emoji: '🎯', label: '+100 XP Bullseye',   color: '#10b981', xp: 100,  rarity: 'UNCOMMON'  },
  { emoji: '🌟', label: '+75 XP Star',        color: '#f59e0b', xp: 75,   rarity: 'COMMON'    },
  { emoji: '🔥', label: '+200 XP Blaze',      color: '#f43f5e', xp: 200,  rarity: 'RARE'      },
  { emoji: '🚀', label: '+250 XP Rocket',     color: '#8b5cf6', xp: 250,  rarity: 'EPIC'      },
  { emoji: '🎁', label: '+50 XP Surprise',    color: '#ec4899', xp: 50,   rarity: 'COMMON'    },
];

const RARITY_COLOR = { LEGENDARY: '#06b6d4', EPIC: '#8b5cf6', RARE: '#6366f1', UNCOMMON: '#10b981', COMMON: '#9ca3af' };

function Particle({ color }) {
  const style = {
    position: 'absolute',
    width:  4 + Math.random() * 8,
    height: 4 + Math.random() * 8,
    borderRadius: Math.random() > 0.5 ? '50%' : '2px',
    background: color,
    left: `${30 + Math.random() * 40}%`,
    top:  `${30 + Math.random() * 40}%`,
    animation: `confettiFall ${0.8 + Math.random() * 0.8}s ease-out forwards`,
    animationDelay: `${Math.random() * 0.3}s`,
    pointerEvents: 'none',
  };
  return <div style={style} />;
}

export default function MysteryBox({ onClose, onClaim }) {
  const [phase, setPhase] = useState('idle'); // idle | shaking | opening | revealed
  const [prize, setPrize] = useState(null);
  const [particles, setParticles] = useState([]);

  const handleBoxClick = () => {
    if (phase !== 'idle') return;
    setPhase('shaking');
    setTimeout(() => {
      setPhase('opening');
      // Pick weighted random prize (higher XP = rarer)
      const weights = [1, 2, 4, 6, 8, 3, 2, 10];
      const total   = weights.reduce((a, b) => a + b, 0);
      let rand = Math.random() * total;
      let idx  = 0;
      for (let i = 0; i < weights.length; i++) { if (rand < weights[i]) { idx = i; break; } rand -= weights[i]; }
      const won = PRIZES[idx];
      setPrize(won);
      setParticles(Array.from({ length: 28 }, (_, i) => ({ id: i, color: [won.color, '#fff', '#f59e0b', '#ec4899'][i % 4] })));
      setTimeout(() => setPhase('revealed'), 600);
    }, 900);
  };

  const handleClaim = () => { onClaim?.(prize); onClose?.(); };

  const boxStyle = {
    idle:     { transform: 'scale(1)',                    filter: `drop-shadow(0 0 18px rgba(245,158,11,0.4))` },
    shaking:  { animation: 'shakeLR 0.15s ease-in-out infinite', filter: `drop-shadow(0 0 28px rgba(245,158,11,0.7))` },
    opening:  { transform: 'scale(1.15)', filter: `drop-shadow(0 0 40px rgba(245,158,11,0.9))` },
    revealed: { transform: 'scale(0) rotateY(180deg)', opacity: 0, transition: 'all 0.5s ease' },
  };

  return (
    <div style={{ position: 'fixed', inset: 0, background: 'var(--overlay)', backdropFilter: 'blur(14px)', zIndex: 1000, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'var(--font)' }}>
      <div className="glass animate-scale-in" style={{ maxWidth: 440, width: '92%', borderRadius: 30, padding: '44px 40px', border: '1px solid var(--border)', boxShadow: 'var(--shadow-lg)', position: 'relative', overflow: 'visible', textAlign: 'center', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 24 }}>

        {/* Particles */}
        {phase === 'revealed' && particles.map(p => <Particle key={p.id} color={p.color} />)}

        {/* Radial glow */}
        <div style={{ position: 'absolute', inset: -20, borderRadius: 40, background: 'radial-gradient(ellipse at 50% 30%, rgba(245,158,11,0.12), transparent 65%)', pointerEvents: 'none' }} />

        <div style={{ position: 'absolute', top: 14, right: 14 }}>
          <button onClick={onClose} style={{ background: 'var(--surface-2)', border: '1px solid var(--border)', borderRadius: 9, color: 'var(--text-muted)', cursor: 'pointer', padding: '6px 10px' }}><Icons.X size={16} /></button>
        </div>

        {phase !== 'revealed' ? (
          <>
            <div>
              <p style={{ color: 'var(--gold)', fontSize: '0.72rem', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.8px', marginBottom: 6 }}>🎁 Mystery Box</p>
              <h2 style={{ fontFamily: 'var(--font-display)', fontWeight: 900, fontSize: '1.7rem', color: 'var(--text)' }}>
                What's <span className="neon-text">Inside?</span>
              </h2>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.82rem', marginTop: 6 }}>Click the box to reveal your prize!</p>
            </div>

            {/* Animated box */}
            <div
              onClick={handleBoxClick}
              style={{ cursor: phase === 'idle' ? 'pointer' : 'default', fontSize: '7rem', lineHeight: 1, position: 'relative', ...boxStyle[phase], transition: phase === 'opening' ? 'all 0.3s cubic-bezier(0.16,1,0.3,1)' : undefined, userSelect: 'none' }}
            >
              📦
              {/* Glow rings */}
              {['rgba(245,158,11,0.25)','rgba(245,158,11,0.12)'].map((c, i) => (
                <div key={i} style={{ position: 'absolute', inset: -(i + 1) * 14, borderRadius: '50%', border: `1px solid ${c}`, animation: `pulseRing ${1.5 + i * 0.5}s ease-out infinite`, animationDelay: `${i * 0.4}s` }} />
              ))}
            </div>

            {phase === 'idle' && (
              <div style={{ display: 'flex', gap: 6, alignItems: 'center' }}>
                {['COMMON','UNCOMMON','RARE','EPIC','LEGENDARY'].map(r => (
                  <span key={r} style={{ padding: '3px 8px', borderRadius: 99, fontSize: '0.62rem', fontWeight: 800, background: `${RARITY_COLOR[r]}15`, border: `1px solid ${RARITY_COLOR[r]}40`, color: RARITY_COLOR[r] }}>{r}</span>
                ))}
              </div>
            )}

            {phase === 'shaking' && <p style={{ color: '#f59e0b', fontWeight: 700, fontSize: '0.88rem', animation: 'dotPulse 0.4s ease-in-out infinite' }}>Opening…✨</p>}
          </>
        ) : (
          prize && (
            <div className="animate-bounce-in" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 18 }}>
              <div>
                <span style={{ padding: '4px 12px', borderRadius: 99, fontSize: '0.68rem', fontWeight: 900, background: `${RARITY_COLOR[prize.rarity]}18`, border: `1px solid ${RARITY_COLOR[prize.rarity]}40`, color: RARITY_COLOR[prize.rarity], letterSpacing: '0.6px', textTransform: 'uppercase' }}>
                  {prize.rarity}
                </span>
              </div>
              <div style={{ fontSize: '5.5rem', filter: `drop-shadow(0 0 22px ${prize.color}90)`, animation: 'floatY 2s ease-in-out infinite' }}>{prize.emoji}</div>
              <div>
                <h3 style={{ fontFamily: 'var(--font-display)', fontWeight: 900, fontSize: '1.7rem', color: prize.color }}>{prize.label}</h3>
                <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem', marginTop: 4 }}>Amazing! Added to your XP balance.</p>
              </div>
              <button
                onClick={handleClaim}
                style={{ padding: '14px 40px', borderRadius: 16, background: `linear-gradient(135deg,${prize.color},var(--primary))`, border: 'none', color: 'var(--text)', fontFamily: 'var(--font-display)', fontWeight: 900, fontSize: '1.05rem', cursor: 'pointer', boxShadow: `0 6px 24px ${prize.color}50`, transition: 'all 0.2s' }}
              >
                🎉 Claim +{prize.xp} XP!
              </button>
            </div>
          )
        )}
      </div>
    </div>
  );
}
