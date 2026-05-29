import React, { useEffect, useState } from 'react';

export default function ScoreFloater({ delta, type }) {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const t = setTimeout(() => setVisible(false), 1100);
    return () => clearTimeout(t);
  }, []);

  if (!visible || delta === null || delta === undefined) return null;

  const label = type === 'positive' ? `+${delta}` : `${delta}`;

  return (
    <div
      className={`score-floater ${type}`}
      aria-hidden="true"
      style={{ top: -8 }}
    >
      {type === 'positive' ? '⚡' : '💔'} {label} XP
    </div>
  );
}
