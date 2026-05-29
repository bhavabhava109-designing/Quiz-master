import React from 'react';

export default function StatsCard({ icon: Icon, label, value, colorClass }) {
  const colorMap = {
    'indigo-glow': { bg: 'rgba(99,102,241,0.1)',   color: '#6366f1' },
    'pink-glow':   { bg: 'rgba(236,72,153,0.1)',   color: '#ec4899' },
    'amber-glow':  { bg: 'rgba(245,158,11,0.1)',   color: '#f59e0b' },
    'emerald-glow':{ bg: 'rgba(16,185,129,0.1)',   color: '#10b981' },
  };
  const { bg, color } = colorMap[colorClass] || { bg: 'rgba(99,102,241,0.1)', color: '#6366f1' };

  return (
    <div
      className="flex items-center gap-4 p-5 rounded-2xl"
      style={{
        background: 'rgba(16,18,32,0.65)',
        border: `1px solid ${color}20`,
        backdropFilter: 'blur(16px)',
      }}
    >
      <div className="w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0" style={{ background: bg }}>
        <Icon size={20} style={{ color }} />
      </div>
      <div>
        <div className="text-gray-400 text-xs font-medium">{label}</div>
        <div className="text-white font-black text-xl" style={{ fontFamily: 'Outfit, sans-serif' }}>{value}</div>
      </div>
    </div>
  );
}
