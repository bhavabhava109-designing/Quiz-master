import React, { useEffect, useState } from 'react';

export default function BrainAnimation({ accuracy = 50, score = 0 }) {
  const [pulseStep, setPulseStep] = useState(0);

  useEffect(() => {
    const iv = setInterval(() => setPulseStep(p => (p + 1) % 6), 400);
    return () => clearInterval(iv);
  }, []);

  const glowColor =
    accuracy >= 80 ? '#10b981' : accuracy >= 50 ? '#6366f1' : '#f43f5e';
  const glowColor2 =
    accuracy >= 80 ? '#06b6d4' : accuracy >= 50 ? '#06b6d4' : '#f59e0b';

  const neuralNodes = [
    { cx: 29, cy: 40, color: '#6366f1', delay: 0 },
    { cx: 71, cy: 40, color: '#06b6d4', delay: 0.3 },
    { cx: 22, cy: 60, color: '#ec4899', delay: 0.6 },
    { cx: 78, cy: 60, color: '#10b981', delay: 0.9 },
    { cx: 35, cy: 75, color: '#f59e0b', delay: 1.2 },
    { cx: 65, cy: 75, color: '#6366f1', delay: 1.5 },
    { cx: 50, cy: 50, color: '#ffffff', delay: 0.15 },
  ];

  return (
    <div className="relative flex items-center justify-center mx-auto" style={{ width: 220, height: 220 }}>
      {/* Outer glow rings */}
      <div
        className="absolute inset-0 rounded-full"
        style={{
          background: `radial-gradient(circle, ${glowColor}25 0%, transparent 70%)`,
          animation: 'brainOuterPulse 2s ease-in-out infinite',
        }}
      />
      <div
        className="absolute rounded-full"
        style={{
          inset: 20,
          background: `radial-gradient(circle, ${glowColor}15 0%, transparent 70%)`,
          animation: 'brainOuterPulse 2s ease-in-out infinite 0.5s',
        }}
      />

      {/* Brain SVG */}
      <svg
        viewBox="0 0 100 100"
        width="180"
        height="180"
        style={{ filter: `drop-shadow(0 0 12px ${glowColor}80)` }}
      >
        <defs>
          <linearGradient id="brainGrad1" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor={glowColor} />
            <stop offset="100%" stopColor={glowColor2} />
          </linearGradient>
          <linearGradient id="brainGrad2" x1="100%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#6366f1" />
            <stop offset="100%" stopColor="#ec4899" />
          </linearGradient>
          <filter id="brainGlow">
            <feGaussianBlur stdDeviation="1.5" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* Left hemisphere fill */}
        <path
          d="M 50,18 C 40,14 26,20 20,32 C 14,44 16,58 22,68 C 14,74 12,86 20,93 C 28,100 42,100 50,94"
          fill={`${glowColor}20`}
          stroke="url(#brainGrad1)"
          strokeWidth="2.5"
          filter="url(#brainGlow)"
        />
        {/* Right hemisphere fill */}
        <path
          d="M 50,18 C 60,14 74,20 80,32 C 86,44 84,58 78,68 C 86,74 88,86 80,93 C 72,100 58,100 50,94"
          fill={`${glowColor2}20`}
          stroke="url(#brainGrad1)"
          strokeWidth="2.5"
          filter="url(#brainGlow)"
        />

        {/* Brain stem */}
        <rect x="46" y="92" width="8" height="10" rx="4" fill="url(#brainGrad1)" opacity="0.8" />

        {/* Center division line */}
        <line x1="50" y1="20" x2="50" y2="92" stroke="rgba(255,255,255,0.15)" strokeWidth="1" strokeDasharray="2,3" />

        {/* Gyri (folds) - Left hemisphere */}
        <path d="M 22,36 Q 30,30 38,36" stroke="#6366f1" strokeWidth="1.8" fill="none" opacity="0.8" filter="url(#brainGlow)" />
        <path d="M 18,52 Q 28,44 38,50" stroke="#6366f1" strokeWidth="1.8" fill="none" opacity="0.8" filter="url(#brainGlow)" />
        <path d="M 20,68 Q 30,62 40,66" stroke="#6366f1" strokeWidth="1.8" fill="none" opacity="0.8" filter="url(#brainGlow)" />
        <path d="M 25,82 Q 34,76 42,80" stroke="#6366f1" strokeWidth="1.5" fill="none" opacity="0.7" />

        {/* Gyri (folds) - Right hemisphere */}
        <path d="M 78,36 Q 70,30 62,36" stroke="#06b6d4" strokeWidth="1.8" fill="none" opacity="0.8" filter="url(#brainGlow)" />
        <path d="M 82,52 Q 72,44 62,50" stroke="#06b6d4" strokeWidth="1.8" fill="none" opacity="0.8" filter="url(#brainGlow)" />
        <path d="M 80,68 Q 70,62 60,66" stroke="#06b6d4" strokeWidth="1.8" fill="none" opacity="0.8" filter="url(#brainGlow)" />
        <path d="M 75,82 Q 66,76 58,80" stroke="#06b6d4" strokeWidth="1.5" fill="none" opacity="0.7" />

        {/* Neural connection lines */}
        {[
          { x1: 29, y1: 40, x2: 50, y2: 50, color: '#6366f1' },
          { x1: 71, y1: 40, x2: 50, y2: 50, color: '#06b6d4' },
          { x1: 22, y1: 60, x2: 50, y2: 50, color: '#ec4899' },
          { x1: 78, y1: 60, x2: 50, y2: 50, color: '#10b981' },
          { x1: 35, y1: 75, x2: 50, y2: 50, color: '#f59e0b' },
          { x1: 65, y1: 75, x2: 50, y2: 50, color: '#6366f1' },
        ].map((line, i) => (
          <line
            key={i}
            x1={line.x1} y1={line.y1}
            x2={line.x2} y2={line.y2}
            stroke={line.color}
            strokeWidth="0.8"
            opacity="0.5"
          >
            <animate
              attributeName="opacity"
              values={i === pulseStep ? '0.1;0.9;0.1' : '0.15;0.4;0.15'}
              dur={`${1.2 + i * 0.2}s`}
              repeatCount="indefinite"
            />
          </line>
        ))}

        {/* Neural pulse nodes */}
        {neuralNodes.map((node, i) => (
          <circle key={i} cx={node.cx} cy={node.cy} r="3.5" fill={node.color}>
            <animate
              attributeName="r"
              values="2.5;4.5;2.5"
              dur={`${1.5 + i * 0.3}s`}
              begin={`${node.delay}s`}
              repeatCount="indefinite"
            />
            <animate
              attributeName="opacity"
              values="0.4;1;0.4"
              dur={`${1.5 + i * 0.3}s`}
              begin={`${node.delay}s`}
              repeatCount="indefinite"
            />
          </circle>
        ))}

        {/* Signal traveling between nodes */}
        <circle r="2" fill="white" opacity="0.9">
          <animateMotion
            dur="3s"
            repeatCount="indefinite"
            path="M29,40 L50,50 L71,40 L50,50 L22,60 L50,50 L78,60 L50,50 L35,75 L50,50 L65,75 L50,50 Z"
          />
          <animate attributeName="opacity" values="0;1;1;1;0" dur="3s" repeatCount="indefinite" />
        </circle>
      </svg>

      <style>{`
        @keyframes brainOuterPulse {
          0%, 100% { transform: scale(1); opacity: 0.7; }
          50% { transform: scale(1.08); opacity: 1; }
        }
      `}</style>
    </div>
  );
}
