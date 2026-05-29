import React, { useState } from 'react';
import { useQuiz } from '../context/QuizContext';
import * as Icons from 'lucide-react';

const PLAYER_COLORS = [
  { primary: '#6366f1', bg: 'rgba(99,102,241,0.12)',  glow: 'rgba(99,102,241,0.5)'  },
  { primary: '#06b6d4', bg: 'rgba(6,182,212,0.12)',   glow: 'rgba(6,182,212,0.5)'   },
  { primary: '#ec4899', bg: 'rgba(236,72,153,0.12)',  glow: 'rgba(236,72,153,0.5)'  },
  { primary: '#f59e0b', bg: 'rgba(245,158,11,0.12)',  glow: 'rgba(245,158,11,0.5)'  },
];

export default function BattlePlay() {
  const {
    battleQuiz, battlePlayers, battleState,
    battleSelectOption, battleNextQuestion, exitBattle,
    currentBattleQuestion, battleScores, battleAnswered, battleTimer,
  } = useQuiz();

  if (!battleQuiz || !battlePlayers) return null;

  const question    = battleQuiz.questions[currentBattleQuestion];
  const totalQs     = battleQuiz.questions.length;
  const progress    = ((currentBattleQuestion + 1) / totalQs) * 100;
  const timeLimit   = battleQuiz.timePerQuestion || 15;
  const circ        = 2 * Math.PI * 22;
  const dashOffset  = circ * (1 - battleTimer / timeLimit);
  const timerColor  = battleTimer <= 4 ? '#f43f5e' : battleTimer <= 8 ? '#f59e0b' : '#06b6d4';
  const playerCount = battlePlayers.length;
  const currentTurn = battleState?.currentTurn ?? 0;
  const currentPlayer = battlePlayers[currentTurn % playerCount];
  const col = PLAYER_COLORS[currentTurn % playerCount];

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', fontFamily: 'Inter, sans-serif' }}>

      {/* Scoreboard header */}
      <header className="glass" style={{ padding: '14px 32px', borderBottom: '1px solid rgba(255,255,255,0.06)', position: 'sticky', top: 0, zIndex: 40 }}>
        <div style={{ maxWidth: 1200, margin: '0 auto', display: 'flex', flexDirection: 'column', gap: 10 }}>
          {/* Player score bars */}
          <div style={{ display: 'grid', gridTemplateColumns: `repeat(${playerCount}, 1fr)`, gap: 12 }}>
            {battlePlayers.map((player, idx) => {
              const isActive = (currentTurn % playerCount) === idx;
              const pc = PLAYER_COLORS[idx];
              const playerScore = battleScores[idx] || 0;
              const maxPossible = totalQs * 160;
              const scorePct = Math.min(100, (playerScore / maxPossible) * 100);
              return (
                <div
                  key={idx}
                  style={{
                    padding: '10px 14px', borderRadius: 14,
                    background: isActive ? pc.bg : 'rgba(255,255,255,0.03)',
                    border: `1px solid ${isActive ? pc.primary : 'rgba(255,255,255,0.07)'}`,
                    boxShadow: isActive ? `0 0 20px ${pc.glow}` : 'none',
                    transition: 'all 0.3s cubic-bezier(0.16,1,0.3,1)',
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 6 }}>
                    <span style={{ fontSize: '1.3rem' }}>{player.avatar}</span>
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                        <span style={{ color: isActive ? '#fff' : '#9ca3af', fontWeight: 700, fontSize: '0.85rem', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                          {player.name}
                          {isActive && <span style={{ marginLeft: 6, fontSize: '0.65rem', background: pc.primary, color: 'var(--text)', padding: '1px 6px', borderRadius: 99, fontWeight: 800 }}>TURN</span>}
                        </span>
                        <span style={{ color: pc.primary, fontWeight: 900, fontFamily: 'var(--font-display)', fontSize: '0.95rem', flexShrink: 0, marginLeft: 6 }}>{playerScore}</span>
                      </div>
                      <div style={{ height: 4, background: 'rgba(255,255,255,0.06)', borderRadius: 99, marginTop: 4, overflow: 'hidden' }}>
                        <div style={{ height: '100%', width: `${scorePct}%`, background: pc.primary, borderRadius: 99, transition: 'width 0.5s cubic-bezier(0.16,1,0.3,1)', boxShadow: `0 0 8px ${pc.glow}` }} />
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Global progress */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <span style={{ color: 'var(--text-muted)', fontSize: '0.75rem', fontWeight: 600, flexShrink: 0 }}>Q{currentBattleQuestion + 1}/{totalQs}</span>
            <div className="progress-track" style={{ flex: 1 }}>
              <div className="progress-fill-bar" style={{ width: `${progress}%` }} />
            </div>
          </div>
        </div>
      </header>

      {/* Main content */}
      <div style={{ flex: 1, display: 'flex', justifyContent: 'center', padding: '32px 24px' }}>
        <div style={{ width: '100%', maxWidth: 760, display: 'flex', flexDirection: 'column', gap: 22 }}>

          {/* Current player banner */}
          <div
            className="animate-slide-down"
            style={{
              display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 12,
              padding: '14px 24px', borderRadius: 16,
              background: col.bg, border: `1px solid ${col.primary}40`,
              boxShadow: `0 0 24px ${col.glow}30`,
            }}
          >
            <span style={{ fontSize: '1.8rem' }}>{currentPlayer.avatar}</span>
            <div>
              <div style={{ color: 'var(--text-muted)', fontSize: '0.72rem', fontWeight: 700, textTransform: 'uppercase' }}>Now Playing</div>
              <div style={{ color: 'var(--text)', fontFamily: 'var(--font-display)', fontWeight: 900, fontSize: '1.15rem' }}>{currentPlayer.name}</div>
            </div>
            {/* Timer */}
            <div className="timer-ring-wrap" style={{ marginLeft: 'auto' }}>
              <svg className="timer-ring-svg" width="52" height="52" viewBox="0 0 52 52">
                <circle className="timer-track" cx="26" cy="26" r="22" />
                <circle
                  className={`timer-fill ${battleTimer <= 4 ? 'critical' : battleTimer <= 8 ? 'warn' : 'safe'}`}
                  cx="26" cy="26" r="22"
                  strokeDasharray={circ}
                  strokeDashoffset={dashOffset}
                />
              </svg>
              <div className="timer-number-inner" style={{ color: timerColor, fontSize: '0.95rem' }}>{battleTimer}</div>
            </div>
          </div>

          {/* Question */}
          <div className="glass animate-fade-in-up" style={{ borderRadius: 22, padding: '28px 32px', border: '1px solid rgba(255,255,255,0.08)' }}>
            <p style={{ color: '#6366f1', fontSize: '0.7rem', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.8px', marginBottom: 10 }}>
              Q{currentBattleQuestion + 1} · {battleQuiz.category}
            </p>
            <h2 style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: '1.2rem', color: 'var(--text)', lineHeight: 1.5 }}>
              {question.question}
            </h2>
          </div>

          {/* Options */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 13 }}>
            {question.options.map((opt, idx) => {
              const answered  = battleAnswered;
              const isCorrect = idx === question.answerIndex;
              const chosen    = battleState?.answers?.[currentTurn] === idx;
              let cls = '';
              if (answered) {
                if (isCorrect)        cls = 'correct-opt';
                else if (chosen)      cls = 'wrong-opt';
                else                  cls = 'dimmed-opt';
              }
              return (
                <button
                  key={idx}
                  disabled={answered}
                  onClick={() => battleSelectOption(idx)}
                  className={`option-btn ${cls}`}
                  style={{ '--opt-order': idx, padding: '16px 20px', borderRadius: 15 }}
                >
                  <div className="opt-letter-badge">{String.fromCharCode(65 + idx)}</div>
                  <span style={{ flex: 1, fontSize: '0.9rem', fontWeight: 500, color: 'var(--text-2)', textAlign: 'left', lineHeight: 1.4 }}>{opt}</span>
                </button>
              );
            })}
          </div>

          {/* Next / explanation */}
          {battleAnswered && (
            <div className="glass animate-fade-in-up" style={{ borderRadius: 18, padding: '22px 26px', border: `1px solid ${battleState?.answers?.[currentTurn] === question.answerIndex ? 'rgba(16,185,129,0.3)' : 'rgba(244,63,94,0.3)'}` }}>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem', lineHeight: 1.6, marginBottom: 14 }}>
                <span style={{ color: '#e5e7eb', fontWeight: 700 }}>Explanation: </span>
                {question.explanation}
              </p>
              <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
                <button
                  onClick={battleNextQuestion}
                  style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '11px 26px', borderRadius: 12, background: `linear-gradient(135deg,${col.primary},#06b6d4)`, color: 'var(--text)', fontWeight: 700, fontSize: '0.9rem', cursor: 'pointer', border: 'none', fontFamily: 'Inter,sans-serif' }}
                >
                  {currentBattleQuestion + 1 === totalQs ? '🏁 See Results' : 'Next Question'}
                  <Icons.ChevronRight size={18} />
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
