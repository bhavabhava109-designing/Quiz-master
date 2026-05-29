import React, { useEffect, useState, useRef } from 'react';

/* Confetti particle colours */
const CONFETTI_COLORS = ['#6366f1','#06b6d4','#ec4899','#10b981','#f59e0b','#f43f5e','#ffffff'];

function ConfettiShower() {
  const pieces = Array.from({ length: 40 }, (_, i) => ({
    id: i,
    left: Math.random() * 100,
    color: CONFETTI_COLORS[i % CONFETTI_COLORS.length],
    duration: 1.8 + Math.random() * 1.4,
    delay: Math.random() * 0.6,
    size: 6 + Math.random() * 6,
    rotate: Math.random() * 360,
  }));

  return (
    <>
      {pieces.map(p => (
        <div
          key={p.id}
          className="confetti-piece"
          style={{
            left: `${p.left}%`,
            top: '-12px',
            width: p.size,
            height: p.size,
            backgroundColor: p.color,
            borderRadius: Math.random() > 0.5 ? '50%' : '2px',
            transform: `rotate(${p.rotate}deg)`,
            animationDuration: `${p.duration}s`,
            animationDelay: `${p.delay}s`,
          }}
        />
      ))}
    </>
  );
}

export default function RewardModal({ reward, onClaim }) {
  const [show, setShow] = useState(false);
  const [countdown, setCountdown] = useState(5);
  const timerRef = useRef(null);

  useEffect(() => {
    if (reward) {
      setShow(true);
      setCountdown(5);
      timerRef.current = setInterval(() => {
        setCountdown(prev => {
          if (prev <= 1) {
            clearInterval(timerRef.current);
            handleClaim();
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    }
    return () => clearInterval(timerRef.current);
  }, [reward]);

  const handleClaim = () => {
    clearInterval(timerRef.current);
    setShow(false);
    setTimeout(() => onClaim(reward), 200);
  };

  if (!reward || !show) return null;

  return (
    <div className="reward-overlay" onClick={handleClaim}>
      <ConfettiShower />

      <div
        className="reward-card"
        onClick={e => e.stopPropagation()}
        style={{ '--reward-color': reward.color }}
      >
        {/* Top gradient bar */}
        <div
          className="absolute top-0 left-0 right-0 h-1 rounded-t-3xl"
          style={{ background: `linear-gradient(to right, ${reward.color}, #6366f1)` }}
        />

        {/* Glow halo behind emoji */}
        <div
          className="absolute inset-0 rounded-3xl opacity-20 pointer-events-none"
          style={{
            background: `radial-gradient(circle at 50% 40%, ${reward.color}80, transparent 60%)`,
          }}
        />

        {/* Pulsing ring */}
        <div
          className="absolute rounded-full animate-pulse-ring pointer-events-none"
          style={{
            inset: 30,
            border: `2px solid ${reward.color}60`,
          }}
        />

        {/* Content */}
        <div className="relative z-10 flex flex-col items-center gap-4">
          <div className="text-center">
            <span
              className="reward-emoji"
              role="img"
              aria-label={reward.title}
              style={{ filter: `drop-shadow(0 0 18px ${reward.color}80)` }}
            >
              {reward.emoji}
            </span>
          </div>

          <div className="space-y-1 text-center">
            <p
              className="text-xs font-bold tracking-widest uppercase"
              style={{ color: reward.color }}
            >
              🎉 Surprise Reward Unlocked!
            </p>
            <h2 className="text-3xl font-black text-white" style={{ fontFamily: 'Outfit, sans-serif' }}>
              {reward.title}
            </h2>
            <p className="text-gray-400 text-sm leading-relaxed max-w-xs mx-auto">
              {reward.description}
            </p>
          </div>

          {/* XP pill */}
          <div
            className="flex items-center gap-2 px-6 py-3 rounded-full font-black text-white text-xl"
            style={{
              background: `linear-gradient(135deg, ${reward.color}30, ${reward.color}15)`,
              border: `1px solid ${reward.color}50`,
              fontFamily: 'Outfit, sans-serif',
            }}
          >
            <span>⚡</span>
            <span>+{reward.xp} XP Bonus!</span>
          </div>

          {/* Claim button */}
          <button
            onClick={handleClaim}
            className="mt-1 px-8 py-3 rounded-2xl font-bold text-white text-base transition-all hover:scale-105 active:scale-95"
            style={{
              background: `linear-gradient(135deg, ${reward.color}, #6366f1)`,
              boxShadow: `0 6px 24px ${reward.color}50`,
              fontFamily: 'Inter, sans-serif',
            }}
          >
            Claim Reward! ({countdown}s)
          </button>

          <p className="text-gray-600 text-xs">Auto-claims in {countdown} seconds • Click anywhere to close</p>
        </div>
      </div>
    </div>
  );
}
