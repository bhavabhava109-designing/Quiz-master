import React, { useEffect, useRef, useState } from 'react';
import * as Icons from 'lucide-react';
import { useQuiz } from '../context/QuizContext';
import BrainAnimation from './BrainAnimation';
import ShareResult from './ShareResult';
import { launchConfetti } from '../utils/confetti';

export default function Analytics() {
  const { currentQuiz, selectedAnswers, highStreak, score, claimedRewards, exitQuiz, selectQuiz } = useQuiz();
  const [filterMode,   setFilterMode]   = useState('ALL');
  const [showShare,    setShowShare]    = useState(false);
  const canvasRef = useRef(null);

  if (!currentQuiz) return null;

  const totalQs  = currentQuiz.questions.length;
  const correct  = selectedAnswers.filter((a, i) => a === currentQuiz.questions[i].answerIndex).length;
  const wrong    = selectedAnswers.filter((a, i) => a !== null && a !== currentQuiz.questions[i].answerIndex).length;
  const timedOut = selectedAnswers.filter(a => a === null).length;
  const accuracy = Math.round((correct / totalQs) * 100);

  let grade, gradeColor, gradeDesc;
  if (accuracy >= 90) {
    grade = 'Grandmaster 🏆'; gradeColor = '#f59e0b';
    gradeDesc = 'Unbelievable! Near-perfect performance. You are a true knowledge champion.';
  } else if (accuracy >= 70) {
    grade = 'Outstanding 🌟'; gradeColor = '#10b981';
    gradeDesc = 'Excellent work! A strong, decisive victory — your knowledge runs deep.';
  } else if (accuracy >= 50) {
    grade = 'Competent ⚔️'; gradeColor = '#6366f1';
    gradeDesc = 'Good effort! A little more practice and you will own this category.';
  } else {
    grade = 'Apprentice 🎓'; gradeColor = '#f43f5e';
    gradeDesc = 'Keep going! Every failure is the foundation of future mastery.';
  }

  const circumference  = 2 * Math.PI * 52;
  const dashOffset     = circumference * (1 - accuracy / 100);
  const totalRewardXP  = claimedRewards.reduce((s, r) => s + r.xp, 0);

  useEffect(() => {
    if (accuracy >= 50 && canvasRef.current) {
      const stop = launchConfetti(canvasRef.current);
      return () => stop?.();
    }
  }, []);

  const filteredQs = currentQuiz.questions
    .map((q, i) => ({ ...q, userChoice: selectedAnswers[i], idx: i }))
    .filter(q => {
      const ok = q.userChoice === q.answerIndex;
      if (filterMode === 'CORRECT')   return ok;
      if (filterMode === 'INCORRECT') return !ok;
      return true;
    });

  return (
    <div style={{ minHeight: '100vh', fontFamily: 'var(--font)' }}>
      <canvas ref={canvasRef} style={{ position: 'fixed', inset: 0, pointerEvents: 'none', zIndex: 50, width: '100%', height: '100%' }} />

      <div style={{ maxWidth: 1100, margin: '0 auto', padding: '40px 40px', display: 'flex', flexDirection: 'column', gap: 28 }}>

        {/* ── HERO RESULT CARD ── */}
        <div
          className="glass animate-fade-in-up"
          style={{ borderRadius: 28, overflow: 'hidden', border: `1px solid ${gradeColor}30` }}
        >
          {/* Top gradient stripe */}
          <div style={{ height: 5, background: `linear-gradient(to right, ${gradeColor}, #6366f1, #06b6d4)` }} />

          <div style={{ padding: '40px 48px', display: 'flex', alignItems: 'center', gap: 48 }}>

            {/* Brain animation section */}
            <div style={{ flexShrink: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 10 }}>
              <BrainAnimation accuracy={accuracy} score={score} />
              <p style={{ color: 'var(--text-muted)', fontSize: '0.72rem', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.6px', textAlign: 'center' }}>
                Neural Analysis Complete
              </p>
            </div>

            {/* Result details */}
            <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 18 }}>
              <div>
                <p style={{ fontSize: '0.72rem', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.8px', color: gradeColor, marginBottom: 8 }}>
                  Quiz Complete · {currentQuiz.title}
                </p>
                <h1 style={{ fontFamily: 'var(--font-display)', fontWeight: 900, fontSize: '2.6rem', color: gradeColor, lineHeight: 1.1, marginBottom: 10 }}>
                  {grade}
                </h1>
                <p style={{ color: 'var(--text-muted)', fontSize: '0.92rem', lineHeight: 1.6, maxWidth: 480 }}>{gradeDesc}</p>
              </div>

              {/* Quick stat chips */}
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
                {[
                  { icon: Icons.CheckCircle2, label: 'Correct',  value: correct,  color: '#10b981' },
                  { icon: Icons.XCircle,      label: 'Wrong',    value: wrong,    color: '#f43f5e' },
                  { icon: Icons.Clock,        label: 'Timed Out',value: timedOut, color: '#f59e0b' },
                  { icon: Icons.Flame,        label: 'Best Streak', value: `${highStreak}x`, color: '#f59e0b' },
                ].map(({ icon: Icon, label, value, color }) => (
                  <div
                    key={label}
                    style={{ display: 'flex', alignItems: 'center', gap: 7, padding: '8px 14px', borderRadius: 10, background: `${color}12`, border: `1px solid ${color}28`, fontSize: '0.82rem' }}
                  >
                    <Icon size={14} style={{ color }} />
                    <span style={{ color: 'var(--text-muted)' }}>{label}</span>
                    <span style={{ color: 'var(--text)', fontWeight: 700 }}>{value}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Accuracy gauge */}
            <div style={{ flexShrink: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 16 }}>
              <div style={{ position: 'relative', width: 160, height: 160 }}>
                <svg className="accuracy-gauge" width="160" height="160" viewBox="0 0 160 160">
                  <circle className="gauge-bg-ring" cx="80" cy="80" r="65" style={{ strokeWidth: 10 }} />
                  <circle
                    className="gauge-fill-ring"
                    cx="80" cy="80" r="65"
                    style={{ strokeWidth: 10, stroke: gradeColor, strokeDasharray: `${2 * Math.PI * 65}`, strokeDashoffset: `${2 * Math.PI * 65 * (1 - accuracy / 100)}`, transition: 'stroke-dashoffset 1.5s ease' }}
                  />
                </svg>
                <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
                  <span style={{ fontFamily: 'var(--font-display)', fontWeight: 900, fontSize: '2.4rem', color: 'var(--text)', lineHeight: 1 }}>{accuracy}%</span>
                  <span style={{ color: 'var(--text-muted)', fontSize: '0.72rem', fontWeight: 600, marginTop: 4 }}>Accuracy</span>
                </div>
              </div>
              <div style={{ textAlign: 'center' }}>
                <div style={{ fontFamily: 'var(--font-display)', fontWeight: 900, fontSize: '1.6rem', color: 'var(--text)' }}>
                  {score.toLocaleString()} <span style={{ color: 'var(--gold)', fontSize: '0.9rem' }}>XP</span>
                </div>
                <div style={{ color: 'var(--text-muted)', fontSize: '0.72rem', fontWeight: 500 }}>Total Score</div>
              </div>
            </div>
          </div>
        </div>

        {/* ── REWARDS EARNED ── */}
        {claimedRewards.length > 0 && (
          <div
            className="glass animate-fade-in-up anim-delay-1"
            style={{ borderRadius: 20, padding: '22px 28px', border: '1px solid rgba(245,158,11,0.22)' }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 14 }}>
              <div style={{ width: 36, height: 36, borderRadius: 10, background: 'rgba(245,158,11,0.14)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <Icons.Gift size={18} style={{ color: '#f59e0b' }} />
              </div>
              <h3 style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: '1rem', color: 'var(--text)' }}>
                Rewards Earned This Session
              </h3>
              <span style={{ marginLeft: 'auto', fontWeight: 800, fontSize: '0.9rem', color: 'var(--gold)' }}>+{totalRewardXP} Bonus XP</span>
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12 }}>
              {claimedRewards.map((r, i) => (
                <div
                  key={i}
                  style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '10px 16px', borderRadius: 14, background: `${r.color}12`, border: `1px solid ${r.color}28` }}
                >
                  <span style={{ fontSize: '1.4rem' }}>{r.emoji}</span>
                  <div>
                    <div style={{ color: 'var(--text)', fontWeight: 700, fontSize: '0.82rem' }}>{r.title}</div>
                    <div style={{ color: r.color, fontWeight: 700, fontSize: '0.75rem' }}>+{r.xp} XP</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ── STATS ROW ── */}
        <div
          className="animate-fade-in-up anim-delay-2"
          style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 16 }}
        >
          {[
            { icon: Icons.Award,     label: 'Final Score',  value: `${score.toLocaleString()} XP`, color: '#6366f1', bg: 'rgba(99,102,241,0.1)' },
            { icon: Icons.Target,    label: 'Accuracy',     value: `${accuracy}%`,                  color: '#10b981', bg: 'rgba(16,185,129,0.1)' },
            { icon: Icons.Flame,     label: 'Best Streak',  value: `${highStreak}x`,                color: '#f59e0b', bg: 'rgba(245,158,11,0.1)'  },
            { icon: Icons.CheckSquare, label: 'Correct Answers', value: `${correct}/${totalQs}`,   color: '#06b6d4', bg: 'rgba(6,182,212,0.1)'   },
          ].map(({ icon: Icon, label, value, color, bg }) => (
            <div
              key={label}
              className="glass"
              style={{ borderRadius: 18, padding: '18px 20px', display: 'flex', alignItems: 'center', gap: 14, border: `1px solid ${color}20` }}
            >
              <div style={{ width: 42, height: 42, borderRadius: 12, background: bg, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                <Icon size={20} style={{ color }} />
              </div>
              <div>
                <div style={{ color: 'var(--text-muted)', fontSize: '0.72rem', fontWeight: 500 }}>{label}</div>
                <div style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: '1.2rem', color: 'var(--text)' }}>{value}</div>
              </div>
            </div>
          ))}
        </div>

        {/* ── QUESTION REVIEW ── */}
        <div
          className="glass animate-fade-in-up anim-delay-3"
          style={{ borderRadius: 22, overflow: 'hidden', border: '1px solid var(--border)' }}
        >
          {/* Header */}
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '20px 28px', borderBottom: '1px solid var(--border-2)', flexWrap: 'wrap', gap: 12 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <Icons.BookOpen size={18} style={{ color: 'var(--primary)' }} />
              <h3 style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: '1.05rem', color: 'var(--text)' }}>
                Detailed Question Review
              </h3>
            </div>
            <div style={{ display: 'flex', gap: 8 }}>
              {[
                { mode: 'ALL',       label: `All (${totalQs})` },
                { mode: 'CORRECT',   label: `✓ Correct (${correct})` },
                { mode: 'INCORRECT', label: `✗ Wrong (${totalQs - correct})` },
              ].map(({ mode, label }) => (
                <button
                  key={mode}
                  onClick={() => setFilterMode(mode)}
                  style={{
                    padding: '7px 16px', borderRadius: 9, fontSize: '0.78rem', fontWeight: 700, cursor: 'pointer', transition: 'all 0.18s', fontFamily: 'var(--font)',
                    background: filterMode === mode ? 'var(--primary)' : 'var(--surface-2)',
                    color:      filterMode === mode ? 'var(--text-inv)' : 'var(--text-muted)',
                    border:     `1px solid ${filterMode === mode ? 'var(--primary)' : 'var(--border)'}`,
                  }}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>

          {/* Question list — 2 columns */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', maxHeight: 560, overflowY: 'auto' }}>
            {filteredQs.map((q, i) => {
              const ok      = q.userChoice === q.answerIndex;
              const timeout = q.userChoice === null;
              return (
                <div
                  key={i}
                  style={{
                    padding: '22px 26px',
                    borderLeft: `4px solid ${ok ? '#10b981' : timeout ? '#f59e0b' : '#f43f5e'}`,
                    borderBottom: '1px solid var(--border-2)',
                    borderRight: (i % 2 === 0) ? '1px solid var(--border-2)' : 'none',
                    display: 'flex', flexDirection: 'column', gap: 12,
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                    <span style={{ color: 'var(--text-muted)', fontSize: '0.72rem', fontWeight: 700 }}>Q{q.idx + 1}</span>
                    <span
                      style={{
                        display: 'flex', alignItems: 'center', gap: 4,
                        padding: '3px 9px', borderRadius: 99, fontSize: '0.7rem', fontWeight: 700,
                        background: ok ? 'rgba(16,185,129,0.12)' : timeout ? 'rgba(245,158,11,0.12)' : 'rgba(244,63,94,0.12)',
                        color:      ok ? '#10b981'               : timeout ? '#f59e0b'               : '#f43f5e',
                      }}
                    >
                      {ok ? <Icons.Check size={10} /> : timeout ? <Icons.Clock size={10} /> : <Icons.X size={10} />}
                      {ok ? 'Correct' : timeout ? 'Timed Out' : 'Wrong'}
                    </span>
                  </div>

                  <p style={{ color: 'var(--text)', fontSize: '0.85rem', fontWeight: 600, lineHeight: 1.55 }}>{q.question}</p>

                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 6 }}>
                    {q.options.map((opt, oi) => {
                      const isRight   = oi === q.answerIndex;
                      const wasChosen = oi === q.userChoice;
                      return (
                        <div
                          key={oi}
                          style={{
                            display: 'flex', alignItems: 'center', gap: 6, padding: '7px 10px', borderRadius: 9, fontSize: '0.75rem',
                            background: isRight ? 'var(--success-bg)' : wasChosen ? 'var(--danger-bg)' : 'var(--surface-2)',
                            border:     `1px solid ${isRight ? 'var(--success)' : wasChosen ? 'var(--danger)' : 'var(--border)'}`,
                          }}
                        >
                          <span style={{ fontWeight: 700, color: isRight ? 'var(--success)' : wasChosen ? 'var(--danger)' : 'var(--text-muted)', minWidth: 14 }}>
                            {String.fromCharCode(65 + oi)}
                          </span>
                          <span style={{ color: isRight || wasChosen ? 'var(--text)' : 'var(--text-muted)', flex: 1, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                            {opt}
                          </span>
                          {isRight   && <Icons.Check size={10} style={{ color: '#10b981', flexShrink: 0 }} />}
                          {wasChosen && !isRight && <Icons.X size={10} style={{ color: '#f43f5e', flexShrink: 0 }} />}
                        </div>
                      );
                    })}
                  </div>

                  {q.explanation && (
                    <div style={{ padding: '10px 14px', borderRadius: 10, background: 'var(--surface-2)', border: '1px solid var(--border-2)', fontSize: '0.78rem', color: 'var(--text-muted)', lineHeight: 1.55 }}>
                      <span style={{ color: 'var(--text-2)', fontWeight: 600 }}>Analysis: </span>{q.explanation}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* ── ACTIONS ── */}
        {showShare && (
          <ShareResult
            score={score}
            accuracy={accuracy}
            grade={grade}
            quizTitle={currentQuiz.title}
            correctAnswers={correct}
            totalQuestions={totalQs}
            onClose={() => setShowShare(false)}
          />
        )}

        <div className="animate-fade-in-up" style={{ display: 'flex', alignItems: 'center', justifyContent: 'flex-end', gap: 14, paddingBottom: 16, flexWrap: 'wrap' }}>
          <button onClick={() => selectQuiz(currentQuiz.id)} className="btn-ghost" style={{ gap: 8, fontSize: '0.9rem' }}>
            <Icons.RotateCcw size={17} /> Retry
          </button>
          <button onClick={() => setShowShare(true)} className="btn-ghost" style={{ gap: 8, fontSize: '0.9rem', color:'var(--success)' }}>
            <Icons.Share2 size={17} /> Share Result
          </button>
          <button onClick={exitQuiz} className="btn-primary" style={{ fontSize: '0.9rem' }}>
            <Icons.Home size={17} /> Dashboard
          </button>
        </div>

      </div>
    </div>
  );
}
