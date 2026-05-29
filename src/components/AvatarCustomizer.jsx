import React, { useState } from 'react';
import * as Icons from 'lucide-react';

const FACE_OPTIONS  = ['🦁','🐯','🦊','🐺','🦅','🐉','🤖','👾','🎭','🧙','⚡','🔥','💎','🚀','🌙','🎪','🧠','👑','🎯','🌈','🦋','🐼','🦄','🐸','🎸','🎩','🦸','🧸','🌟','🏆'];
const BG_COLORS     = ['#6366f1','#06b6d4','#ec4899','#f59e0b','#10b981','#f43f5e','#8b5cf6','#14b8a6','#f97316','#84cc16'];
const FRAME_STYLES  = [
  { id: 'none',      label: 'No Frame',   style: {} },
  { id: 'gold',      label: '👑 Gold',    style: { border: '3px solid #f59e0b', boxShadow: '0 0 18px rgba(245,158,11,0.6)' } },
  { id: 'neon',      label: '⚡ Neon',    style: { border: '3px solid #06b6d4', boxShadow: '0 0 18px rgba(6,182,212,0.6)' } },
  { id: 'fire',      label: '🔥 Fire',    style: { border: '3px solid #f43f5e', boxShadow: '0 0 18px rgba(244,63,94,0.6)'  } },
  { id: 'galaxy',    label: '🌌 Galaxy',  style: { border: '3px solid #8b5cf6', boxShadow: '0 0 18px rgba(139,92,246,0.6)'  } },
];
const BADGES        = ['🏆 Champion','⚡ Speed King','🧠 Genius','🔥 Streak Lord','💎 Diamond','🌟 Legend','🎯 Sharpshooter','🚀 Rocket','👾 Cyber Punk','🎓 Scholar'];
const TITLE_COLORS  = ['#f59e0b','#06b6d4','#ec4899','#10b981','#6366f1','#f43f5e'];

export default function AvatarCustomizer({ initialAvatar, onSave, onClose }) {
  const saved = (() => {
    try { return JSON.parse(localStorage.getItem('qm_avatar') || 'null'); } catch { return null; }
  })();

  const [face,    setFace]    = useState(saved?.face    || '🦁');
  const [bgColor, setBgColor] = useState(saved?.bgColor || '#6366f1');
  const [frame,   setFrame]   = useState(saved?.frame   || 'none');
  const [badge,   setBadge]   = useState(saved?.badge   || BADGES[0]);
  const [badgeColor, setBadgeColor] = useState(saved?.badgeColor || TITLE_COLORS[0]);
  const [name,    setName]    = useState(saved?.name    || 'Player');
  const [tab,     setTab]     = useState('face');

  const selectedFrame = FRAME_STYLES.find(f => f.id === frame) || FRAME_STYLES[0];

  const handleSave = () => {
    const avatar = { face, bgColor, frame, badge, badgeColor, name };
    localStorage.setItem('qm_avatar', JSON.stringify(avatar));
    onSave?.(avatar);
    onClose?.();
  };

  const TABS = [
    { id: 'face',  label: '😀 Avatar', icon: Icons.Smile },
    { id: 'color', label: '🎨 Color',  icon: Icons.Palette },
    { id: 'frame', label: '🖼 Frame',  icon: Icons.Frame },
    { id: 'badge', label: '🏅 Badge',  icon: Icons.Award },
  ];

  return (
    <div style={{ position: 'fixed', inset: 0, background: 'var(--overlay)', backdropFilter: 'blur(12px)', zIndex: 1000, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 20, fontFamily: 'var(--font)' }}>
      <div className="glass animate-scale-in" style={{ width: '100%', maxWidth: 780, borderRadius: 28, padding: 0, border: '1px solid rgba(255,255,255,0.1)', overflow: 'hidden', display: 'flex', flexDirection: 'column', maxHeight: '90vh' }}>

        {/* Header */}
        <div style={{ padding: '22px 28px', borderBottom: '1px solid rgba(255,255,255,0.07)', display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexShrink: 0 }}>
          <div>
            <h2 style={{ fontFamily: 'var(--font-display)', fontWeight: 900, fontSize: '1.4rem', color: 'var(--text)' }}>
              ✨ Avatar <span className="neon-text">Customizer</span>
            </h2>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.78rem', marginTop: 3 }}>Create your unique player identity</p>
          </div>
          <button onClick={onClose} style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.09)', borderRadius: 10, color: 'var(--text-muted)', cursor: 'pointer', padding: '8px 12px' }}>
            <Icons.X size={18} />
          </button>
        </div>

        <div style={{ display: 'flex', flex: 1, overflow: 'hidden', minHeight: 0 }}>
          {/* Left: preview */}
          <div style={{ width: 240, flexShrink: 0, borderRight: '1px solid rgba(255,255,255,0.07)', padding: '28px 20px', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 18 }}>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.72rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.7px' }}>Preview</p>

            {/* Avatar circle */}
            <div style={{ width: 110, height: 110, borderRadius: '50%', background: bgColor, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '3.8rem', ...selectedFrame.style, transition: 'all 0.3s cubic-bezier(0.16,1,0.3,1)', boxShadow: selectedFrame.style.boxShadow || `0 0 30px ${bgColor}50` }} className="animate-float-y">
              {face}
            </div>

            {/* Name */}
            <div style={{ textAlign: 'center' }}>
              <div style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: '1.15rem', color: 'var(--text)' }}>{name || 'Player'}</div>
              <div style={{ fontSize: '0.75rem', fontWeight: 700, color: badgeColor, marginTop: 4 }}>{badge}</div>
            </div>

            {/* Name input */}
            <input
              value={name}
              onChange={e => setName(e.target.value.slice(0, 16))}
              placeholder="Your name"
              style={{ width: '100%', padding: '9px 13px', borderRadius: 10, background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', color: 'var(--text)', fontSize: '0.88rem', fontWeight: 600, fontFamily: 'Inter,sans-serif', outline: 'none', textAlign: 'center' }}
            />

            <button onClick={handleSave} style={{ width: '100%', padding: '12px', borderRadius: 13, background: 'linear-gradient(135deg,#6366f1,#06b6d4)', border: 'none', color: 'var(--text)', fontWeight: 800, fontSize: '0.9rem', cursor: 'pointer', fontFamily: 'var(--font-display)', boxShadow: '0 4px 18px rgba(99,102,241,0.4)' }}>
              💾 Save Avatar
            </button>
          </div>

          {/* Right: editor */}
          <div style={{ flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
            {/* Tabs */}
            <div style={{ display: 'flex', borderBottom: '1px solid rgba(255,255,255,0.07)', padding: '0 4px', flexShrink: 0 }}>
              {TABS.map(({ id, label, icon: Icon }) => (
                <button
                  key={id}
                  onClick={() => setTab(id)}
                  style={{ flex: 1, padding: '16px 8px', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6, border: 'none', borderBottom: `2px solid ${tab === id ? '#6366f1' : 'transparent'}`, background: 'none', color: tab === id ? '#6366f1' : '#6b7280', fontWeight: 700, fontSize: '0.8rem', cursor: 'pointer', transition: 'all 0.2s', fontFamily: 'Inter,sans-serif' }}
                >
                  <Icon size={15} /> {label}
                </button>
              ))}
            </div>

            {/* Tab content */}
            <div style={{ flex: 1, overflowY: 'auto', padding: '22px 24px' }}>

              {/* Face tab */}
              {tab === 'face' && (
                <div>
                  <p style={{ color: 'var(--text-muted)', fontSize: '0.75rem', fontWeight: 700, marginBottom: 14, textTransform: 'uppercase', letterSpacing: '0.5px' }}>Choose Your Avatar</p>
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(6, 1fr)', gap: 10 }}>
                    {FACE_OPTIONS.map(f => (
                      <button
                        key={f}
                        onClick={() => setFace(f)}
                        style={{ width: '100%', aspectRatio: '1', borderRadius: 14, fontSize: '1.8rem', cursor: 'pointer', transition: 'all 0.18s cubic-bezier(0.16,1,0.3,1)', background: face === f ? 'rgba(99,102,241,0.18)' : 'rgba(255,255,255,0.03)', border: `2px solid ${face === f ? '#6366f1' : 'rgba(255,255,255,0.07)'}`, transform: face === f ? 'scale(1.12)' : 'scale(1)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
                      >
                        {f}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Color tab */}
              {tab === 'color' && (
                <div>
                  <p style={{ color: 'var(--text-muted)', fontSize: '0.75rem', fontWeight: 700, marginBottom: 14, textTransform: 'uppercase', letterSpacing: '0.5px' }}>Background Color</p>
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: 12 }}>
                    {BG_COLORS.map(c => (
                      <button
                        key={c}
                        onClick={() => setBgColor(c)}
                        style={{ width: '100%', aspectRatio: '1', borderRadius: 16, background: c, cursor: 'pointer', border: `3px solid ${bgColor === c ? '#fff' : 'transparent'}`, transform: bgColor === c ? 'scale(1.1)' : 'scale(1)', transition: 'all 0.18s', boxShadow: bgColor === c ? `0 0 20px ${c}80` : 'none' }}
                      />
                    ))}
                  </div>
                </div>
              )}

              {/* Frame tab */}
              {tab === 'frame' && (
                <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                  <p style={{ color: 'var(--text-muted)', fontSize: '0.75rem', fontWeight: 700, marginBottom: 6, textTransform: 'uppercase', letterSpacing: '0.5px' }}>Avatar Frame</p>
                  {FRAME_STYLES.map(f => (
                    <button
                      key={f.id}
                      onClick={() => setFrame(f.id)}
                      style={{ display: 'flex', alignItems: 'center', gap: 14, padding: '14px 18px', borderRadius: 14, background: frame === f.id ? 'rgba(99,102,241,0.12)' : 'rgba(255,255,255,0.03)', border: `1px solid ${frame === f.id ? '#6366f1' : 'rgba(255,255,255,0.07)'}`, cursor: 'pointer', transition: 'all 0.2s', fontFamily: 'Inter,sans-serif' }}
                    >
                      <div style={{ width: 44, height: 44, borderRadius: '50%', background: bgColor, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.4rem', flexShrink: 0, ...f.style }}>{face}</div>
                      <span style={{ color: frame === f.id ? '#fff' : '#9ca3af', fontWeight: 700, fontSize: '0.9rem' }}>{f.label}</span>
                      {frame === f.id && <Icons.CheckCircle2 size={18} style={{ color: '#6366f1', marginLeft: 'auto' }} />}
                    </button>
                  ))}
                </div>
              )}

              {/* Badge tab */}
              {tab === 'badge' && (
                <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
                  <div>
                    <p style={{ color: 'var(--text-muted)', fontSize: '0.75rem', fontWeight: 700, marginBottom: 10, textTransform: 'uppercase', letterSpacing: '0.5px' }}>Choose Badge</p>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                      {BADGES.map(b => (
                        <button
                          key={b}
                          onClick={() => setBadge(b)}
                          style={{ padding: '11px 16px', borderRadius: 12, background: badge === b ? 'rgba(99,102,241,0.12)' : 'rgba(255,255,255,0.03)', border: `1px solid ${badge === b ? '#6366f1' : 'rgba(255,255,255,0.07)'}`, color: badge === b ? badgeColor : '#9ca3af', fontWeight: 700, fontSize: '0.88rem', textAlign: 'left', cursor: 'pointer', fontFamily: 'Inter,sans-serif', transition: 'all 0.18s' }}
                        >
                          {b}
                        </button>
                      ))}
                    </div>
                  </div>
                  <div>
                    <p style={{ color: 'var(--text-muted)', fontSize: '0.75rem', fontWeight: 700, marginBottom: 10, textTransform: 'uppercase', letterSpacing: '0.5px' }}>Badge Colour</p>
                    <div style={{ display: 'flex', gap: 10 }}>
                      {TITLE_COLORS.map(c => (
                        <button key={c} onClick={() => setBadgeColor(c)} style={{ width: 36, height: 36, borderRadius: 10, background: c, cursor: 'pointer', border: `3px solid ${badgeColor === c ? '#fff' : 'transparent'}`, transform: badgeColor === c ? 'scale(1.15)' : 'scale(1)', transition: 'all 0.18s', boxShadow: badgeColor === c ? `0 0 14px ${c}80` : 'none' }} />
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
