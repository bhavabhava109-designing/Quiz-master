import React, { useState, useRef, useCallback } from 'react';
import * as Icons from 'lucide-react';

const SEGMENTS = [
  { label: '+200 XP',     color: '#6366f1', emoji: '⚡', value: { type: 'xp',      amount: 200  } },
  { label: 'MEGA SPIN',   color: '#ec4899', emoji: '🎰', value: { type: 'spin',     amount: 0    } },
  { label: '+500 XP',     color: '#f59e0b', emoji: '💥', value: { type: 'xp',      amount: 500  } },
  { label: 'POWER-UP',    color: '#10b981', emoji: '🚀', value: { type: 'powerup',  amount: 0    } },
  { label: '+100 XP',     color: '#06b6d4', emoji: '✨', value: { type: 'xp',      amount: 100  } },
  { label: 'MYSTERY BOX', color: '#f43f5e', emoji: '🎁', value: { type: 'mystery',  amount: 0    } },
  { label: '+350 XP',     color: '#8b5cf6', emoji: '🏆', value: { type: 'xp',      amount: 350  } },
  { label: 'WILD CARD',   color: '#14b8a6', emoji: '🃏', value: { type: 'wildcard', amount: 0    } },
];

const NUM_SEGS = SEGMENTS.length;
const SEG_ANGLE = 360 / NUM_SEGS;

function drawWheel(canvas, rotation) {
  const ctx = canvas.getContext('2d');
  const W = canvas.width;
  const cx = W / 2, cy = W / 2, r = W / 2 - 8;
  ctx.clearRect(0, 0, W, W);

  SEGMENTS.forEach((seg, i) => {
    const startAngle = ((i * SEG_ANGLE - 90 + rotation) * Math.PI) / 180;
    const endAngle   = (((i + 1) * SEG_ANGLE - 90 + rotation) * Math.PI) / 180;

    // Segment fill
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.arc(cx, cy, r, startAngle, endAngle);
    ctx.closePath();
    ctx.fillStyle = seg.color;
    ctx.fill();
    ctx.strokeStyle = 'rgba(0,0,0,0.25)';
    ctx.lineWidth = 2;
    ctx.stroke();

    // Text
    const midAngle = (startAngle + endAngle) / 2;
    const tx = cx + (r * 0.65) * Math.cos(midAngle);
    const ty = cy + (r * 0.65) * Math.sin(midAngle);
    ctx.save();
    ctx.translate(tx, ty);
    ctx.rotate(midAngle + Math.PI / 2);
    ctx.fillStyle = '#fff';
    ctx.font = `bold ${W * 0.038}px Outfit, sans-serif`;
    ctx.textAlign = 'center';
    ctx.fillText(seg.emoji, 0, -14);
    ctx.font = `600 ${W * 0.032}px Inter, sans-serif`;
    ctx.fillText(seg.label, 0, 6);
    ctx.restore();
  });

  // Center circle
  ctx.beginPath();
  ctx.arc(cx, cy, 28, 0, 2 * Math.PI);
  ctx.fillStyle = '#0a0b10';
  ctx.fill();
  ctx.strokeStyle = 'rgba(255,255,255,0.2)';
  ctx.lineWidth = 2;
  ctx.stroke();

  // Center logo
  ctx.fillStyle = '#fff';
  ctx.font = 'bold 18px Outfit';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('🎯', cx, cy);
}

export default function SpinWheel({ onClose, onWin }) {
  const canvasRef    = useRef(null);
  const rafRef       = useRef(null);
  const [spinning,   setSpinning]   = useState(false);
  const [result,     setResult]     = useState(null);
  const [rotation,   setRotation]   = useState(0);
  const rotRef       = useRef(0);

  // Draw initial wheel
  React.useEffect(() => {
    if (canvasRef.current) drawWheel(canvasRef.current, 0);
  }, []);

  const spin = useCallback(() => {
    if (spinning) return;
    setResult(null);
    setSpinning(true);

    // Random target rotation: 5-10 full spins + random segment
    const winIndex    = Math.floor(Math.random() * NUM_SEGS);
    const extraSpins  = (5 + Math.floor(Math.random() * 5)) * 360;
    const targetAngle = extraSpins + (360 - winIndex * SEG_ANGLE - SEG_ANGLE / 2);
    const duration    = 4500 + Math.random() * 1000; // 4.5–5.5s
    const startTime   = performance.now();
    const startRot    = rotRef.current;

    function easeOut(t) {
      return 1 - Math.pow(1 - t, 4);
    }

    function animate(now) {
      const elapsed  = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const current  = startRot + targetAngle * easeOut(progress);
      rotRef.current = current;

      if (canvasRef.current) drawWheel(canvasRef.current, current % 360);

      if (progress < 1) {
        rafRef.current = requestAnimationFrame(animate);
      } else {
        setSpinning(false);
        setResult(SEGMENTS[winIndex]);
        onWin?.(SEGMENTS[winIndex].value);
      }
    }

    rafRef.current = requestAnimationFrame(animate);
  }, [spinning, onWin]);

  React.useEffect(() => () => { if (rafRef.current) cancelAnimationFrame(rafRef.current); }, []);

  return (
    <div style={{ position: 'fixed', inset: 0, background: 'var(--overlay)', backdropFilter: 'blur(14px)', zIndex: 1000, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '20px', overflowY: 'auto' }}>
      <div className="glass-bright animate-scale-in" style={{ borderRadius: 30, padding: '36px 44px', border: '1px solid var(--border)', maxWidth: 560, width: '95%', position: 'relative', overflow: 'visible', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 24, boxShadow: 'var(--shadow-lg)', margin: 'auto' }}>

        {/* Ambient glow */}
        <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(ellipse at 50% 0%, rgba(139,92,246,0.12), transparent 65%)', borderRadius: 30, pointerEvents: 'none' }} />

        {/* Close */}
        <button onClick={onClose} style={{ position: 'absolute', top: 16, right: 16, background: 'var(--surface-2)', border: '1px solid var(--border)', borderRadius: 10, color: 'var(--text-muted)', cursor: 'pointer', padding: '6px 10px' }}>
          <Icons.X size={17} />
        </button>

        <div style={{ textAlign: 'center' }}>
          <p style={{ color: 'var(--primary)', fontSize: '0.72rem', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '1px', marginBottom: 6 }}>🎡 Fortune Wheel</p>
          <h2 style={{ fontFamily: 'var(--font-display)', fontWeight: 900, fontSize: '1.8rem', color: 'var(--text)' }}>
            Spin Your <span className="neon-text">Fortune!</span>
          </h2>
        </div>

        {/* Pointer */}
        <div style={{ position: 'relative', width: 380, height: 380 }}>
          {/* Glow ring */}
          <div style={{ position: 'absolute', inset: -12, borderRadius: '50%', background: 'conic-gradient(from 0deg, #6366f1, #06b6d4, #ec4899, #f59e0b, #6366f1)', opacity: 0.18, filter: 'blur(10px)', animation: 'gradientShift 3s linear infinite', backgroundSize: '300% 300%' }} />

          {/* Pointer triangle */}
          <div style={{ position: 'absolute', top: -6, left: '50%', transform: 'translateX(-50%)', zIndex: 10 }}>
            <div style={{ width: 0, height: 0, borderLeft: '12px solid transparent', borderRight: '12px solid transparent', borderTop: '28px solid #fff', filter: 'drop-shadow(0 0 8px rgba(255,255,255,0.8))' }} />
          </div>

          <canvas
            ref={canvasRef}
            width={380}
            height={380}
            style={{ borderRadius: '50%', cursor: spinning ? 'wait' : 'pointer', boxShadow: '0 0 40px rgba(99,102,241,0.25)', display: 'block' }}
            onClick={spin}
          />
        </div>

        {/* Spin button */}
        {!result ? (
          <button
            onClick={spin}
            disabled={spinning}
            style={{
              display: 'flex', alignItems: 'center', gap: 10, padding: '14px 40px',
              borderRadius: 16, fontFamily: 'var(--font-display)', fontWeight: 900, fontSize: '1.05rem',
              background: spinning ? 'var(--surface-2)' : 'var(--grad-1)',
              color: spinning ? 'var(--text-muted)' : '#fff', border: 'none', cursor: spinning ? 'wait' : 'pointer',
              boxShadow: spinning ? 'none' : 'var(--shadow-lg)',
              transition: 'all 0.25s cubic-bezier(0.16,1,0.3,1)',
              animation: spinning ? 'none' : 'pulseGlow 2s ease-in-out infinite',
            }}
          >
            {spinning ? (
              <><Icons.Loader size={22} style={{ animation: 'spin 0.8s linear infinite' }} /> Spinning…</>
            ) : (
              <><Icons.RotateCw size={22} /> SPIN THE WHEEL!</>
            )}
          </button>
        ) : (
          <div className="animate-bounce-in" style={{ textAlign: 'center', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 14 }}>
            <div style={{ fontSize: '4rem', filter: `drop-shadow(0 0 22px ${result.color}90)`, animation: 'floatY 2s ease-in-out infinite' }}>{result.emoji}</div>
            <div>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.78rem', fontWeight: 700, marginBottom: 4 }}>🎉 You Won!</p>
              <h3 style={{ fontFamily: 'var(--font-display)', fontWeight: 900, fontSize: '1.55rem', color: result.color }}>{result.label}</h3>
            </div>
            <div style={{ display: 'flex', gap: 12 }}>
              <button onClick={spin} className="btn-ghost">🎡 Spin Again</button>
              <button onClick={onClose} style={{ padding: '11px 24px', borderRadius: 12, background: `linear-gradient(135deg,${result.color},#8b5cf6)`, border: 'none', color: 'var(--text)', fontWeight: 700, fontSize: '0.85rem', cursor: 'pointer', fontFamily: "'Space Grotesk',sans-serif", boxShadow: `0 4px 18px ${result.color}50` }}>
                Claim & Close
              </button>
            </div>
          </div>
        )}
      </div>
      <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
    </div>
  );
}
