import React, { useRef, useState } from 'react';
import * as Icons from 'lucide-react';

export default function ShareResult({ score, accuracy, grade, quizTitle, correctAnswers, totalQuestions, onClose }) {
  const cardRef = useRef(null);
  const [copied, setCopied] = useState(false);

  const shareUrl  = window.location.href;
  const gradeEmoji = accuracy >= 90 ? '🏆' : accuracy >= 70 ? '🌟' : accuracy >= 50 ? '⚔️' : '🎓';
  const gradeColor = accuracy >= 90 ? '#f59e0b' : accuracy >= 70 ? '#10b981' : accuracy >= 50 ? '#6366f1' : '#f43f5e';

  const shareText = `🎯 I just scored ${score} XP on QuizMaster!\n🧠 Quiz: ${quizTitle}\n✅ Accuracy: ${accuracy}%  ${gradeEmoji}\n\nCan you beat me? 🔥\n${shareUrl}`;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(shareText);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch { }
  };

  const shareWhatsApp = () => window.open(`https://wa.me/?text=${encodeURIComponent(shareText)}`, '_blank');
  const shareTwitter  = () => window.open(`https://twitter.com/intent/tweet?text=${encodeURIComponent(shareText)}`, '_blank');
  const shareFacebook = () => window.open(`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(shareUrl)}&quote=${encodeURIComponent(shareText)}`, '_blank');

  const handleDownload = () => {
    if (!cardRef.current) return;
    // Use html2canvas-like approach with a link — simple implementation
    alert('To save your result card, press Ctrl+P and save as PDF, or right-click the card and Save Image!');
  };

  const BARS = [
    { label: 'Score',         value: `${score} XP`,            color: '#f59e0b' },
    { label: 'Accuracy',      value: `${accuracy}%`,            color: gradeColor },
    { label: 'Correct',       value: `${correctAnswers}/${totalQuestions}`, color: '#10b981' },
  ];

  return (
    <div style={{ position: 'fixed', inset: 0, background: 'var(--overlay)', backdropFilter: 'blur(12px)', zIndex: 1000, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 24, fontFamily: 'var(--font)' }}>
      <div className="animate-scale-in" style={{ width: '100%', maxWidth: 620, display: 'flex', flexDirection: 'column', gap: 18 }}>

        {/* Share Card (the "result card" people will screenshot) */}
        <div
          ref={cardRef}
          style={{
            borderRadius: 28,
            overflow: 'hidden',
            background: 'linear-gradient(145deg, #0d0f1e 0%, #12102b 60%, #0a1525 100%)',
            border: `1px solid ${gradeColor}40`,
            boxShadow: `0 0 60px ${gradeColor}20, 0 32px 80px rgba(0,0,0,0.5)`,
            position: 'relative',
          }}
        >
          {/* Top stripe */}
          <div style={{ height: 5, background: `linear-gradient(to right, ${gradeColor}, #6366f1, #06b6d4)` }} />

          {/* Card body */}
          <div style={{ padding: '36px 40px', display: 'flex', flexDirection: 'column', gap: 24 }}>
            {/* Header */}
            <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
              <div style={{ width: 48, height: 48, borderRadius: 14, background: 'linear-gradient(135deg,#6366f1,#06b6d4)', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 4px 18px rgba(99,102,241,0.4)' }}>
                <Icons.Sparkles size={24} color="#fff" />
              </div>
              <div>
                <h1 style={{ fontFamily: 'var(--font-display)', fontWeight: 900, fontSize: '1.5rem', lineHeight: 1 }}>
                  Quiz<span className="neon-text">Master</span>
                </h1>
                <p style={{ color: 'var(--text-muted)', fontSize: '0.72rem', marginTop: 2 }}>Knowledge Arena Result</p>
              </div>
              <div style={{ marginLeft: 'auto', fontSize: '2.8rem', filter: `drop-shadow(0 0 14px ${gradeColor}80)` }}>{gradeEmoji}</div>
            </div>

            {/* Quiz title */}
            <div style={{ padding: '14px 18px', borderRadius: 14, background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.07)' }}>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.7rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.6px', marginBottom: 4 }}>Completed Quiz</p>
              <p style={{ color: 'var(--text)', fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: '1.05rem' }}>{quizTitle}</p>
            </div>

            {/* Stat bars */}
            <div style={{ display: 'flex', gap: 14 }}>
              {BARS.map(({ label, value, color }) => (
                <div key={label} style={{ flex: 1, padding: '16px 14px', borderRadius: 16, background: `${color}12`, border: `1px solid ${color}28`, textAlign: 'center' }}>
                  <div style={{ color, fontFamily: 'var(--font-display)', fontWeight: 900, fontSize: '1.5rem' }}>{value}</div>
                  <div style={{ color: 'var(--text-muted)', fontSize: '0.72rem', fontWeight: 600, marginTop: 2 }}>{label}</div>
                </div>
              ))}
            </div>

            {/* Grade */}
            <div style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '14px 18px', borderRadius: 14, background: `${gradeColor}10`, border: `1px solid ${gradeColor}25` }}>
              <Icons.Award size={20} style={{ color: gradeColor }} />
              <div>
                <div style={{ color: 'var(--text-muted)', fontSize: '0.7rem', fontWeight: 600 }}>Achievement Unlocked</div>
                <div style={{ color: gradeColor, fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: '1.05rem' }}>
                  {accuracy >= 90 ? 'Grandmaster 🏆' : accuracy >= 70 ? 'Outstanding 🌟' : accuracy >= 50 ? 'Competent ⚔️' : 'Apprentice 🎓'}
                </div>
              </div>
            </div>

            {/* Footer */}
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', color: '#374151', fontSize: '0.7rem' }}>
              <span>quizmaster.app</span>
              <span>{new Date().toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}</span>
            </div>
          </div>
        </div>

        {/* Share action buttons */}
        <div className="glass" style={{ borderRadius: 22, padding: '22px 28px', border: '1px solid rgba(255,255,255,0.08)', display: 'flex', flexDirection: 'column', gap: 14 }}>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.78rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.6px' }}>
            <Icons.Share2 size={13} style={{ display: 'inline', marginRight: 6 }} />
            Share Your Result
          </p>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 10 }}>
            {/* WhatsApp */}
            <button
              onClick={shareWhatsApp}
              style={shareBtn('#25d366', 'rgba(37,211,102,0.12)')}
            >
              <span style={{ fontSize: '1.4rem' }}>💬</span>
              <span style={{ fontSize: '0.78rem', fontWeight: 700 }}>WhatsApp</span>
            </button>
            {/* Twitter */}
            <button
              onClick={shareTwitter}
              style={shareBtn('#1d9bf0', 'rgba(29,155,240,0.12)')}
            >
              <span style={{ fontSize: '1.4rem' }}>𝕏</span>
              <span style={{ fontSize: '0.78rem', fontWeight: 700 }}>Twitter</span>
            </button>
            {/* Facebook */}
            <button
              onClick={shareFacebook}
              style={shareBtn('#1877f2', 'rgba(24,119,242,0.12)')}
            >
              <span style={{ fontSize: '1.4rem' }}>📘</span>
              <span style={{ fontSize: '0.78rem', fontWeight: 700 }}>Facebook</span>
            </button>
            {/* Copy */}
            <button
              onClick={handleCopy}
              style={shareBtn(copied ? '#10b981' : '#6366f1', copied ? 'rgba(16,185,129,0.12)' : 'rgba(99,102,241,0.12)')}
            >
              {copied ? <Icons.CheckCircle2 size={20} /> : <Icons.Copy size={20} />}
              <span style={{ fontSize: '0.78rem', fontWeight: 700 }}>{copied ? 'Copied!' : 'Copy Link'}</span>
            </button>
          </div>
        </div>

        {/* Close */}
        <button
          onClick={onClose}
          style={{ padding: '13px', borderRadius: 14, background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)', color: 'var(--text-muted)', fontWeight: 700, fontSize: '0.9rem', cursor: 'pointer', fontFamily: 'Inter,sans-serif' }}
        >
          Close
        </button>
      </div>
    </div>
  );
}

function shareBtn(color, bg) {
  return {
    display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
    gap: 6, padding: '14px 10px', borderRadius: 14,
    background: bg, border: `1px solid ${color}30`,
    color, cursor: 'pointer', transition: 'all 0.22s cubic-bezier(0.16,1,0.3,1)',
    fontFamily: 'Inter,sans-serif',
  };
}
