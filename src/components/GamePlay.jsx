import React, { useState, useEffect, useRef } from 'react';
import * as Icons from 'lucide-react';
import { useQuiz } from '../context/QuizContext';
import ScoreFloater from './ScoreFloater';

export default function GamePlay() {
  const {
    currentQuiz, currentQuestionIndex, selectedAnswers,
    streak, score, isAnswered, showExplanation,
    timer, lastScoreDelta, WRONG_PENALTY,
    selectOption, nextQuestion, exitQuiz,
  } = useQuiz();

  const [shouldShake, setShouldShake] = useState(false);
  const [floaterKey,  setFloaterKey]  = useState(0);
  const [showExitConfirm, setShowExitConfirm] = useState(false);
  const prevDeltaRef = useRef(null);

  useEffect(() => {
    if (lastScoreDelta && lastScoreDelta !== prevDeltaRef.current) {
      prevDeltaRef.current = lastScoreDelta;
      setFloaterKey(k => k + 1);
      if (lastScoreDelta.type === 'negative') {
        setShouldShake(true);
        setTimeout(() => setShouldShake(false), 450);
      }
    }
  }, [lastScoreDelta]);

  if (!currentQuiz) return null;

  const question      = currentQuiz.questions[currentQuestionIndex];
  const totalQs       = currentQuiz.questions.length;
  const progress      = ((currentQuestionIndex + 1) / totalQs) * 100;
  const timeLimit     = currentQuiz.timePerQuestion || 15;
  const circumference = 2 * Math.PI * 26;
  const dashOffset    = circumference * (1 - timer / timeLimit);
  const timerClass    = timer <= 4 ? 'critical' : timer <= 8 ? 'warn' : 'safe';
  const timerColor    = timer <= 4 ? 'var(--coral)' : timer <= 8 ? 'var(--gold)' : 'var(--teal)';
  const userChoice    = selectedAnswers[currentQuestionIndex];
  const isCorrect     = userChoice === question.answerIndex;

  return (
    <div style={{ minHeight:'100vh', display:'flex', flexDirection:'column', fontFamily:'var(--font)', position:'relative', zIndex:1 }}>

      {/* Exit Confirm Modal */}
      {showExitConfirm && (
        <div style={{ position:'fixed', inset:0, background:'var(--overlay)', backdropFilter:'blur(14px)', zIndex:9999, display:'flex', alignItems:'center', justifyContent:'center' }}>
          <div className="glass-bright animate-scale-in" style={{ maxWidth:380, width:'92%', borderRadius:'var(--radius-xl)', padding:'36px 32px', textAlign:'center', display:'flex', flexDirection:'column', gap:20 }}>
            <div style={{ width:56, height:56, borderRadius:'50%', background:'var(--danger-bg)', border:'1px solid var(--border)', display:'flex', alignItems:'center', justifyContent:'center', margin:'0 auto' }}>
              <Icons.LogOut size={26} style={{ color:'var(--danger)' }} />
            </div>
            <div>
              <h2 style={{ fontFamily:'var(--font-display)', fontWeight:900, fontSize:'1.35rem', color:'var(--text)', marginBottom:8 }}>Exit Quiz?</h2>
              <p style={{ color:'var(--text-muted)', fontSize:'0.85rem', lineHeight:1.65 }}>Your current progress and score will be lost.</p>
            </div>
            <div style={{ display:'flex', gap:12 }}>
              <button onClick={()=>setShowExitConfirm(false)} className="btn-ghost" style={{ flex:1, justifyContent:'center' }}>Keep Playing</button>
              <button onClick={exitQuiz} className="btn-danger" style={{ flex:1, justifyContent:'center', padding:'12px' }}>
                <Icons.LogOut size={15}/> Exit
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Sticky Header */}
      <header className="glass" style={{ position:'sticky', top:0, zIndex:50, borderRadius:0, borderTop:'none', borderLeft:'none', borderRight:'none', padding:'13px 36px', display:'flex', alignItems:'center', justifyContent:'space-between', gap:12 }}>
        <div style={{ display:'flex', alignItems:'center', gap:12 }}>
          <button onClick={()=>setShowExitConfirm(true)} className="btn-danger" style={{ padding:'8px 16px', fontSize:'0.8rem' }}>
            <Icons.LogOut size={14}/> Exit
          </button>
          <span style={{ padding:'5px 12px', borderRadius:99, background:'var(--primary-bg)', border:'1px solid var(--border)', color:'var(--primary)', fontSize:'0.7rem', fontWeight:800, textTransform:'uppercase', letterSpacing:'0.6px' }}>
            {currentQuiz.category}
          </span>
        </div>
        <div style={{ position:'absolute', left:'50%', transform:'translateX(-50%)', display:'flex', alignItems:'center', gap:10 }}>
          <span style={{ fontFamily:'var(--font-display)', fontWeight:800, fontSize:'0.95rem', color:'var(--text)', whiteSpace:'nowrap' }}>{currentQuiz.title}</span>
        </div>
        <div style={{ position:'relative', display:'flex', alignItems:'center', gap:9, padding:'9px 20px', borderRadius:13, background:'var(--gold-bg)', border:'1px solid var(--border)', minWidth:140, justifyContent:'center' }}>
          {lastScoreDelta && <ScoreFloater key={floaterKey} delta={lastScoreDelta.value} type={lastScoreDelta.type} />}
          <Icons.Zap size={14} style={{ color:'var(--gold)' }} />
          <span style={{ color:'var(--text-muted)', fontSize:'0.72rem', fontWeight:600 }}>Score</span>
          <span style={{ color:'var(--text)', fontFamily:'var(--font-display)', fontWeight:900, fontSize:'1.1rem' }}>{score.toLocaleString()}</span>
        </div>
      </header>

      {/* Main Content */}
      <div style={{ flex:1, display:'flex', justifyContent:'center', padding:'36px 24px', position:'relative', zIndex:1 }}>
        <div style={{ width:'100%', maxWidth:780, display:'flex', flexDirection:'column', gap:22 }}>

          {/* Progress */}
          <div className="animate-fade-in-up">
            <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between', marginBottom:10 }}>
              <span style={{ color:'var(--text-muted)', fontSize:'0.82rem', fontWeight:600 }}>
                Question <span style={{ color:'var(--text)', fontWeight:800 }}>{currentQuestionIndex + 1}</span> of {totalQs}
              </span>
              <div style={{ display:'flex', alignItems:'center', gap:10 }}>
                {streak >= 2 && <div className="streak-badge"><Icons.Flame size={13}/> {streak}× Streak!</div>}
                <span style={{ color:'var(--text-faint)', fontSize:'0.75rem', fontWeight:600 }}>{Math.round(progress)}%</span>
              </div>
            </div>
            <div className="progress-track"><div className="progress-fill-bar" style={{ width:`${progress}%` }} /></div>
          </div>

          {/* Question Card */}
          <div className={`glass animate-fade-in-up anim-delay-1 ${shouldShake ? 'animate-shake' : ''}`} style={{ borderRadius:'var(--radius-lg)', padding:'30px 34px', position:'relative', overflow:'hidden' }}>
            <div style={{ display:'flex', alignItems:'flex-start', gap:22 }}>
              <div className="timer-ring-wrap" style={{ width:68, height:68 }}>
                <svg className="timer-ring-svg" width="68" height="68" viewBox="0 0 68 68">
                  <circle className="timer-track" cx="34" cy="34" r="26" />
                  <circle className={`timer-fill ${timerClass}`} cx="34" cy="34" r="26" strokeDasharray={circumference} strokeDashoffset={dashOffset} />
                </svg>
                <div className="timer-number-inner" style={{ color:timerColor, fontSize:'1.15rem' }}>{timer}</div>
              </div>
              <div style={{ flex:1 }}>
                <p style={{ fontSize:'0.68rem', fontWeight:800, textTransform:'uppercase', letterSpacing:'0.8px', color:'var(--primary)', marginBottom:10 }}>
                  Q{currentQuestionIndex + 1} · {currentQuiz.category}
                </p>
                <h2 style={{ fontFamily:'var(--font-display)', fontWeight:700, fontSize:'1.22rem', color:'var(--text)', lineHeight:1.55 }}>{question.question}</h2>
                {!isAnswered && (
                  <div style={{ display:'flex', alignItems:'center', gap:6, marginTop:12, fontSize:'0.73rem', color:'var(--text-muted)' }}>
                    <Icons.AlertCircle size={12} style={{ color:'var(--coral)', flexShrink:0 }} />
                    Wrong: <span style={{ color:'var(--coral)', fontWeight:700 }}>−{WRONG_PENALTY} XP</span>
                    &nbsp;·&nbsp;
                    Correct: <span style={{ color:'var(--success)', fontWeight:700 }}>+100 XP + speed bonus</span>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Options */}
          <div className="animate-fade-in-up anim-delay-2" style={{ display:'grid', gridTemplateColumns:'repeat(2,1fr)', gap:13 }}>
            {question.options.map((opt, idx) => {
              const isThisCorrect = idx === question.answerIndex;
              const chosenThis    = userChoice === idx;
              let cls = '';
              if (isAnswered) { if (isThisCorrect) cls='correct-opt'; else if (chosenThis) cls='wrong-opt'; else cls='dimmed-opt'; }
              return (
                <button key={idx} onClick={()=>selectOption(idx)} disabled={isAnswered} className={`option-btn ${cls}`} style={{ '--opt-order': idx }}>
                  <div className="opt-letter-badge">
                    {isAnswered && isThisCorrect ? <Icons.Check size={15} style={{color:'var(--success)'}}/> :
                     isAnswered && chosenThis    ? <Icons.X size={15} style={{color:'var(--danger)'}}/> :
                     <span>{String.fromCharCode(65+idx)}</span>}
                  </div>
                  <span style={{ flex:1, textAlign:'left', fontSize:'0.9rem', fontWeight:500, lineHeight:1.45, color:'var(--text-2)' }}>{opt}</span>
                  {isAnswered && isThisCorrect && <Icons.CheckCircle2 size={17} style={{color:'var(--success)',flexShrink:0}}/>}
                  {isAnswered && chosenThis && !isThisCorrect && <Icons.XCircle size={17} style={{color:'var(--danger)',flexShrink:0}}/>}
                </button>
              );
            })}
          </div>

          {/* Explanation */}
          {showExplanation && (
            <div className="glass animate-fade-in-up" style={{ borderRadius:'var(--radius-lg)', padding:'24px 28px', display:'flex', flexDirection:'column', gap:14 }}>
              <div style={{ display:'flex', alignItems:'center', gap:9, fontWeight:700, fontSize:'0.9rem' }}>
                {userChoice===null ? (
                  <><Icons.Clock size={17} style={{color:'var(--gold)'}}/><span style={{color:'var(--gold)'}}>Time Expired!</span></>
                ) : isCorrect ? (
                  <><Icons.CheckCircle2 size={17} style={{color:'var(--success)'}}/><span style={{color:'var(--success)'}}>Correct!</span></>
                ) : (
                  <><Icons.XCircle size={17} style={{color:'var(--danger)'}}/><span style={{color:'var(--danger)'}}>Wrong answer!</span></>
                )}
              </div>
              <p style={{ color:'var(--text-muted)', fontSize:'0.86rem', lineHeight:1.68 }}>
                <span style={{color:'var(--text-2)', fontWeight:600}}>Explanation: </span>{question.explanation}
              </p>
              <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center', gap:12 }}>
                <button onClick={()=>setShowExitConfirm(true)} className="btn-danger" style={{ padding:'10px 18px', fontSize:'0.82rem' }}>
                  <Icons.LogOut size={14}/> Exit Quiz
                </button>
                <button onClick={nextQuestion} className="btn-primary" style={{ padding:'11px 28px', fontSize:'0.9rem' }}>
                  {currentQuestionIndex + 1 === totalQs ? '🏁 See Results' : 'Next Question'} <Icons.ChevronRight size={17}/>
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
