import React, { useState } from 'react';
import * as Icons from 'lucide-react';
import { useQuiz } from '../context/QuizContext';

const CATEGORIES = ['Technology','Science','Mathematics','History','Geography','Literature','Sports','Movies','Music','Custom'];
const DIFFICULTIES = ['Easy','Intermediate','Advanced'];

export default function Creator() {
  const { saveCustomQuiz, setGameState } = useQuiz();
  const [title,           setTitle]           = useState('');
  const [description,     setDescription]     = useState('');
  const [category,        setCategory]        = useState('Technology');
  const [difficulty,      setDifficulty]      = useState('Intermediate');
  const [timePerQuestion, setTimePerQuestion] = useState(15);
  const [formError,       setFormError]       = useState('');
  const [questions, setQuestions] = useState([
    { question:'', options:['','','',''], answerIndex:0, explanation:'' },
  ]);

  const addQuestion = () => setQuestions(q => [...q, { question:'', options:['','','',''], answerIndex:0, explanation:'' }]);
  const removeQuestion = idx => { if (questions.length === 1) return; setQuestions(q => q.filter((_,i) => i !== idx)); };
  const updateQuestion = (qi, field, val) => { setQuestions(q => { const a = [...q]; a[qi] = { ...a[qi], [field]:val }; return a; }); };
  const updateOption = (qi, oi, val) => { setQuestions(q => { const a = [...q]; const opts = [...a[qi].options]; opts[oi] = val; a[qi] = { ...a[qi], options:opts }; return a; }); };

  const handleSubmit = () => {
    setFormError('');
    if (!title.trim()) return setFormError('Quiz title is required.');
    if (questions.some(q => !q.question.trim())) return setFormError('All question texts must be filled.');
    if (questions.some(q => q.options.some(o => !o.trim()))) return setFormError('All answer options must be filled in.');
    saveCustomQuiz({ title, description, category, difficulty, timePerQuestion, questions });
  };

  const inputBase = {
    background:'var(--input-bg)', border:'1px solid var(--input-border)',
    borderRadius:'var(--radius-sm)', color:'var(--text)', padding:'12px 16px',
    fontSize:'0.875rem', width:'100%', outline:'none', fontFamily:'var(--font)',
    transition:'border-color 0.25s, box-shadow 0.25s, background 0.35s',
  };
  const focusIn = e => { e.target.style.borderColor='var(--primary)'; e.target.style.boxShadow='0 0 0 3px var(--primary-bg)'; };
  const focusOut = e => { e.target.style.borderColor='var(--input-border)'; e.target.style.boxShadow='none'; };

  return (
    <div style={{ minHeight:'100vh', fontFamily:'var(--font)', position:'relative', zIndex:1 }}>
      <div style={{ maxWidth:780, margin:'0 auto', padding:'36px 24px', display:'flex', flexDirection:'column', gap:24 }}>

        {/* Header */}
        <div className="animate-fade-in-down" style={{ display:'flex', alignItems:'center', justifyContent:'space-between', flexWrap:'wrap', gap:12 }}>
          <div style={{ display:'flex', alignItems:'center', gap:14 }}>
            <div style={{ width:46, height:46, borderRadius:14, background:'var(--coral-bg)', border:'1px solid var(--border)', display:'flex', alignItems:'center', justifyContent:'center' }}>
              <Icons.Wand2 size={22} style={{ color:'var(--coral)' }} />
            </div>
            <div>
              <h1 style={{ fontFamily:'var(--font-display)', fontWeight:900, fontSize:'1.5rem', color:'var(--text)' }}>
                Creator <span className="neon-text">Studio</span>
              </h1>
              <p style={{ color:'var(--text-faint)', fontSize:'0.74rem', fontWeight:500, marginTop:2 }}>Build your custom quiz challenge</p>
            </div>
          </div>
          <button onClick={()=>setGameState('DASHBOARD')} className="btn-ghost"><Icons.ArrowLeft size={15}/> Back</button>
        </div>

        {/* Quiz Info Card */}
        <div className="glass animate-fade-in-up anim-delay-1" style={{ borderRadius:'var(--radius-lg)', padding:28, display:'flex', flexDirection:'column', gap:20 }}>
          <h2 style={{ fontFamily:'var(--font-display)', fontWeight:700, fontSize:'1rem', color:'var(--text)', display:'flex', alignItems:'center', gap:8 }}>
            <Icons.Info size={16} style={{ color:'var(--primary)' }} /> Quiz Details
          </h2>
          <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:16 }}>
            <div style={{ gridColumn:'1 / -1', display:'flex', flexDirection:'column', gap:6 }}>
              <label style={{ color:'var(--text-muted)', fontSize:'0.72rem', fontWeight:700, textTransform:'uppercase', letterSpacing:'0.6px' }}>Quiz Title *</label>
              <input style={inputBase} placeholder="e.g. Ultimate Science Challenge" value={title} onChange={e=>setTitle(e.target.value)} onFocus={focusIn} onBlur={focusOut} />
            </div>
            <div style={{ gridColumn:'1 / -1', display:'flex', flexDirection:'column', gap:6 }}>
              <label style={{ color:'var(--text-muted)', fontSize:'0.72rem', fontWeight:700, textTransform:'uppercase', letterSpacing:'0.6px' }}>Description</label>
              <textarea style={{ ...inputBase, resize:'vertical', minHeight:72 }} placeholder="A short description..." value={description} onChange={e=>setDescription(e.target.value)} onFocus={focusIn} onBlur={focusOut} />
            </div>
            <div style={{ display:'flex', flexDirection:'column', gap:6 }}>
              <label style={{ color:'var(--text-muted)', fontSize:'0.72rem', fontWeight:700, textTransform:'uppercase', letterSpacing:'0.6px' }}>Category</label>
              <select style={{ ...inputBase, cursor:'pointer' }} value={category} onChange={e=>setCategory(e.target.value)}>
                {CATEGORIES.map(c=><option key={c} value={c} style={{ background:'var(--select-bg)', color:'var(--text)' }}>{c}</option>)}
              </select>
            </div>
            <div style={{ display:'flex', flexDirection:'column', gap:6 }}>
              <label style={{ color:'var(--text-muted)', fontSize:'0.72rem', fontWeight:700, textTransform:'uppercase', letterSpacing:'0.6px' }}>Difficulty</label>
              <select style={{ ...inputBase, cursor:'pointer' }} value={difficulty} onChange={e=>setDifficulty(e.target.value)}>
                {DIFFICULTIES.map(d=><option key={d} value={d} style={{ background:'var(--select-bg)', color:'var(--text)' }}>{d}</option>)}
              </select>
            </div>
            <div style={{ display:'flex', flexDirection:'column', gap:6 }}>
              <label style={{ color:'var(--text-muted)', fontSize:'0.72rem', fontWeight:700, textTransform:'uppercase', letterSpacing:'0.6px' }}>Time Per Question (sec)</label>
              <input type="number" min={5} max={60} style={inputBase} value={timePerQuestion} onChange={e=>setTimePerQuestion(e.target.value)} onFocus={focusIn} onBlur={focusOut} />
            </div>
          </div>
        </div>

        {/* Questions */}
        <div style={{ display:'flex', flexDirection:'column', gap:16 }}>
          <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between' }}>
            <h2 style={{ fontFamily:'var(--font-display)', fontWeight:700, fontSize:'1rem', color:'var(--text)', display:'flex', alignItems:'center', gap:8 }}>
              <Icons.HelpCircle size={16} style={{ color:'var(--teal)' }} /> Questions ({questions.length})
            </h2>
            <button onClick={addQuestion} className="btn-ghost" style={{ color:'var(--teal)', borderColor:'var(--teal-bg)' }}>
              <Icons.Plus size={15}/> Add Question
            </button>
          </div>
          {questions.map((q, qi) => (
            <div key={qi} className="glass animate-fade-in-up" style={{ borderRadius:'var(--radius-lg)', padding:24, display:'flex', flexDirection:'column', gap:16 }}>
              <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between' }}>
                <span style={{ fontSize:'0.72rem', fontWeight:800, textTransform:'uppercase', letterSpacing:'0.8px', color:'var(--primary)', display:'flex', alignItems:'center', gap:6 }}>
                  <Icons.Hash size={13}/> Question {qi+1}
                </span>
                {questions.length > 1 && <button onClick={()=>removeQuestion(qi)} style={{ background:'var(--danger-bg)', border:'1px solid var(--border)', borderRadius:8, color:'var(--danger)', cursor:'pointer', padding:'5px 8px' }}><Icons.Trash2 size={14}/></button>}
              </div>
              <div style={{ display:'flex', flexDirection:'column', gap:6 }}>
                <label style={{ color:'var(--text-muted)', fontSize:'0.72rem', fontWeight:700, textTransform:'uppercase', letterSpacing:'0.6px' }}>Question Text *</label>
                <textarea style={{ ...inputBase, resize:'vertical', minHeight:64 }} placeholder="Enter your question..." value={q.question} onChange={e=>updateQuestion(qi,'question',e.target.value)} onFocus={focusIn} onBlur={focusOut} />
              </div>
              <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:10 }}>
                {q.options.map((opt, oi) => {
                  const isCorrect = q.answerIndex === oi;
                  return (
                    <div key={oi} style={{ display:'flex', alignItems:'center', gap:8 }}>
                      <button onClick={()=>updateQuestion(qi,'answerIndex',oi)} title="Mark as correct" style={{ width:32, height:32, borderRadius:'50%', flexShrink:0, display:'flex', alignItems:'center', justifyContent:'center', fontSize:'0.75rem', fontWeight:800, fontFamily:'var(--font-display)', background:isCorrect?'var(--success)':'var(--surface-2)', border:`2px solid ${isCorrect?'var(--success)':'var(--border)'}`, color:isCorrect?'#fff':'var(--text-muted)', cursor:'pointer', transition:'all 0.22s', boxShadow:isCorrect?'0 0 12px var(--success-bg)':'none' }}>
                        {isCorrect ? <Icons.Check size={14}/> : String.fromCharCode(65+oi)}
                      </button>
                      <input style={{ ...inputBase, flex:1, padding:'10px 14px', borderColor:isCorrect?'var(--success)':'var(--input-border)', background:isCorrect?'var(--success-bg)':'var(--input-bg)' }} placeholder={`Option ${String.fromCharCode(65+oi)}`} value={opt} onChange={e=>updateOption(qi,oi,e.target.value)} onFocus={focusIn} onBlur={e=>{ e.target.style.borderColor=isCorrect?'var(--success)':'var(--input-border)'; e.target.style.boxShadow='none'; }} />
                    </div>
                  );
                })}
              </div>
              <p style={{ color:'var(--text-faint)', fontSize:'0.72rem', display:'flex', alignItems:'center', gap:5 }}><Icons.Info size={11}/> Click the badge to mark correct answer</p>
              <div style={{ display:'flex', flexDirection:'column', gap:6 }}>
                <label style={{ color:'var(--text-muted)', fontSize:'0.72rem', fontWeight:700, textTransform:'uppercase', letterSpacing:'0.6px' }}>Explanation (optional)</label>
                <input style={inputBase} placeholder="Explain why this is correct..." value={q.explanation} onChange={e=>updateQuestion(qi,'explanation',e.target.value)} onFocus={focusIn} onBlur={focusOut} />
              </div>
            </div>
          ))}
        </div>

        {/* Error */}
        {formError && (
          <div className="animate-fade-in-up" style={{ display:'flex', alignItems:'center', gap:12, padding:'14px 18px', borderRadius:'var(--radius-sm)', background:'var(--danger-bg)', border:'1px solid var(--border)', color:'var(--danger)', fontSize:'0.85rem', fontWeight:600 }}>
            <Icons.AlertCircle size={17}/> {formError}
          </div>
        )}

        {/* Submit */}
        <div style={{ display:'flex', alignItems:'center', gap:14, paddingBottom:32 }}>
          <button onClick={()=>setGameState('DASHBOARD')} className="btn-ghost" style={{ flex:1, justifyContent:'center', padding:'14px' }}>Cancel</button>
          <button onClick={handleSubmit} className="btn-primary" style={{ flex:2, padding:'14px 28px', fontSize:'0.92rem' }}>
            <Icons.Save size={17}/> Publish Quiz
          </button>
        </div>
      </div>
    </div>
  );
}
