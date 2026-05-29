import React, { useState } from 'react';
import * as Icons from 'lucide-react';
import { useQuiz } from '../context/QuizContext';
import SpinWheel       from './SpinWheel';
import AvatarCustomizer from './AvatarCustomizer';
import MysteryBox      from './MysteryBox';
import VoiceHostPanel  from './VoiceHostPanel';

const renderIcon = (name, size = 20) => { const C = Icons[name] || Icons.HelpCircle; return <C size={size} />; };

/* ── Stat Detail Modal ── */
function StatModal({ stat, onClose }) {
  if (!stat) return null;
  return (
    <div style={{ position:'fixed', inset:0, background:'var(--overlay)', backdropFilter:'blur(14px)', zIndex:9999, display:'flex', alignItems:'center', justifyContent:'center', padding:20 }} onClick={onClose}>
      <div className="glass-bright animate-scale-in" style={{ maxWidth:400, width:'100%', borderRadius:'var(--radius-xl)', padding:'36px 32px', position:'relative' }} onClick={e=>e.stopPropagation()}>
        <button onClick={onClose} style={{ position:'absolute', top:14, right:14, background:'var(--surface-2)', border:'1px solid var(--border)', borderRadius:9, color:'var(--text-muted)', cursor:'pointer', padding:'6px 10px' }}><Icons.X size={16}/></button>
        <div style={{ width:52, height:52, borderRadius:15, background:stat.bgVar, border:`1px solid var(--border)`, display:'flex', alignItems:'center', justifyContent:'center', marginBottom:18 }}>
          <stat.icon size={26} style={{ color:stat.colorVar }} />
        </div>
        <h2 style={{ fontFamily:'var(--font-display)', fontWeight:900, fontSize:'2rem', color:stat.colorVar, marginBottom:6 }}>{stat.value}<span style={{ fontSize:'1rem', marginLeft:4 }}>{stat.unit}</span></h2>
        <p style={{ color:'var(--text)', fontWeight:700, fontSize:'1.05rem', marginBottom:8 }}>{stat.label}</p>
        <p style={{ color:'var(--text-muted)', fontSize:'0.85rem', lineHeight:1.65 }}>{stat.detail}</p>
      </div>
    </div>
  );
}

export default function Dashboard() {
  const { quizzes, stats, selectQuiz, setGameState, resetStats, theme, toggleTheme, soundOn, toggleSound } = useQuiz();

  const [activeCategory, setActiveCategory] = useState('All');
  const [showSpin,   setShowSpin]   = useState(false);
  const [showAvatar, setShowAvatar] = useState(false);
  const [showMystery,setShowMystery]= useState(false);
  const [showVoice,  setShowVoice]  = useState(false);
  const [bonusXP,    setBonusXP]    = useState(0);
  const [activeStat, setActiveStat] = useState(null);

  const handleCreatorAccess = () => {
    const isAdmin = localStorage.getItem('qm_admin_access');
    if (isAdmin === 'true') {
      setGameState('CREATOR_DASHBOARD');
    } else {
      const password = window.prompt("Admin Access Required. Please enter the admin password:");
      if (password === "admin123") {
        localStorage.setItem('qm_admin_access', 'true');
        alert("Admin access granted!");
        setGameState('CREATOR_DASHBOARD');
      } else if (password !== null) {
        alert("Incorrect admin password.");
      }
    }
  };

  const categories = ['All', ...new Set(quizzes.map(q => q.category))];
  const filtered   = activeCategory === 'All' ? quizzes : quizzes.filter(q => q.category === activeCategory);
  const completed  = stats.completedQuizzes || 0;
  const avgAcc     = completed > 0 ? Math.round(stats.history.reduce((a,c) => a + c.accuracy, 0) / completed) : 0;
  const totalXP    = (stats.totalXP || 0) + bonusXP;
  const savedAvatar = (() => { try { return JSON.parse(localStorage.getItem('qm_avatar') || 'null'); } catch { return null; } })();

  const statCards = [
    { icon:Icons.Zap,          label:'TOTAL XP',     value:totalXP.toLocaleString(), unit:'XP', colorVar:'var(--primary)',  bgVar:'var(--primary-bg)',   detail:`You've earned ${totalXP.toLocaleString()} XP across all quizzes.` },
    { icon:Icons.BookOpenCheck, label:'QUIZZES DONE', value:completed,                unit:'',   colorVar:'var(--gold)',     bgVar:'var(--gold-bg)',      detail:`You've completed ${completed} quiz${completed !== 1 ? 'zes' : ''}.` },
    { icon:Icons.Flame,         label:'BEST STREAK',  value:stats.bestStreak || 0,    unit:'×',  colorVar:'var(--coral)',    bgVar:'var(--coral-bg)',     detail:`Your longest answer streak is ${stats.bestStreak || 0} in a row!` },
    { icon:Icons.Target,        label:'AVG ACCURACY', value:avgAcc,                   unit:'%',  colorVar:'var(--teal)',     bgVar:'var(--teal-bg)',      detail:`Average accuracy across all quizzes is ${avgAcc}%.` },
  ];

  const diffColor = { Easy:'var(--success)', Intermediate:'var(--gold)', Advanced:'var(--coral)', Custom:'var(--primary)' };
  const diffBg    = { Easy:'var(--success-bg)', Intermediate:'var(--gold-bg)', Advanced:'var(--coral-bg)', Custom:'var(--primary-bg)' };

  return (
    <div style={{ minHeight:'100vh', fontFamily:'var(--font)', position:'relative', zIndex:1 }}>

      {/* ── Modals ── */}
      {showSpin    && <SpinWheel        onClose={()=>setShowSpin(false)}    onWin={p=>{ if(p?.amount) setBonusXP(b=>b+p.amount); }} />}
      {showAvatar  && <AvatarCustomizer onClose={()=>setShowAvatar(false)}  onSave={()=>{}} />}
      {showMystery && <MysteryBox       onClose={()=>setShowMystery(false)} onClaim={p=>{ if(p?.xp) setBonusXP(b=>b+p.xp); }} />}
      {showVoice   && <VoiceHostPanel   onClose={()=>setShowVoice(false)} />}
      {activeStat  && <StatModal stat={activeStat} onClose={()=>setActiveStat(null)} />}

      <div style={{ maxWidth:1440, margin:'0 auto', padding:'24px 36px 80px', display:'flex', flexDirection:'column', gap:22, position:'relative', zIndex:1 }}>

        {/* ═══════════════════════════════════════════════════
            HEADER BAR — matches reference image
            ═══════════════════════════════════════════════════ */}
        <header className="glass animate-fade-in-down" style={{ display:'flex', alignItems:'center', justifyContent:'space-between', padding:'14px 24px', borderRadius:'var(--radius-lg)', gap:14, flexWrap:'wrap' }}>
          {/* Logo + user */}
          <div style={{ display:'flex', alignItems:'center', gap:12 }}>
            <div style={{ width:44, height:44, borderRadius:13, background:'var(--grad-1)', display:'flex', alignItems:'center', justifyContent:'center', boxShadow:'var(--shadow-glow)', fontSize:'1.5rem', flexShrink:0 }}>
              🦋
            </div>
            <div>
              <h1 style={{ fontFamily:'var(--font-display)', fontWeight:900, fontSize:'1.6rem', lineHeight:1, color:'var(--text)' }}>
                Quiz<span className="neon-text">Master</span>
              </h1>
              <p style={{ color:'var(--text-faint)', fontSize:'0.7rem', fontWeight:500, marginTop:2 }}>
                {savedAvatar ? `${savedAvatar.name} · 🦋 ${savedAvatar.badge}` : 'durga · 🦋 Genius'}
              </p>
            </div>
          </div>

          {/* Nav buttons — matches reference bar */}
          <nav style={{ display:'flex', alignItems:'center', gap:6, flexWrap:'wrap' }}>
            <button onClick={toggleTheme} className="btn-ghost" style={{ gap:6 }}>
              {theme==='dark' ? <Icons.Sun size={14} style={{color:'var(--gold)'}}/> : <Icons.Moon size={14} style={{color:'var(--primary)'}}/>}
              <span style={{fontSize:'0.78rem'}}>{theme==='dark'?'Light':'Dark'}</span>
            </button>
            <button onClick={()=>setShowAvatar(true)} className="btn-ghost">
              <Icons.Smile size={14} style={{color:'var(--coral)'}}/> <span style={{fontSize:'0.78rem'}}>Avatar</span>
            </button>
            <button onClick={()=>setShowVoice(true)} className="btn-ghost">
              <Icons.Mic size={14} style={{color:'var(--teal)'}}/> <span style={{fontSize:'0.78rem'}}>AI Host</span>
            </button>
            <button onClick={()=>setShowSpin(true)} className="btn-ghost" style={{ borderColor:'var(--gold-bg)', color:'var(--gold-2)' }}>
              🎡 <span style={{fontSize:'0.78rem'}}>Spin</span>
            </button>
            <button onClick={()=>setShowMystery(true)} className="btn-ghost" style={{ borderColor:'var(--coral-bg)', color:'var(--coral)' }}>
              📦 <span style={{fontSize:'0.78rem'}}>Mystery</span>
            </button>
            <button onClick={()=>setGameState('BATTLE_LOBBY')} className="btn-ghost" style={{ borderColor:'var(--secondary-bg)', color:'var(--secondary)' }}>
              <Icons.Swords size={14}/> <span style={{fontSize:'0.78rem'}}>Battle</span>
            </button>
            <button onClick={handleCreatorAccess} className="btn-primary" style={{ padding:'9px 20px', fontSize:'0.82rem', borderRadius:12 }}>
              <Icons.Plus size={16}/> Create Quiz
            </button>
          </nav>
        </header>

        {/* ═══════════════════════════════════════════════════
            STAT CARDS — 4-column grid matching ref
            ═══════════════════════════════════════════════════ */}
        <section className="animate-fade-in-up anim-delay-1" style={{ display:'grid', gridTemplateColumns:'repeat(4,1fr)', gap:16 }}>
          {statCards.map(s => (
            <div key={s.label} className="stat-card glass" onClick={()=>setActiveStat(s)}>
              <div style={{ width:46, height:46, borderRadius:14, background:s.bgVar, border:'1px solid var(--border)', display:'flex', alignItems:'center', justifyContent:'center', flexShrink:0 }}>
                <s.icon size={22} style={{color:s.colorVar}} />
              </div>
              <div style={{ flex:1, minWidth:0 }}>
                <div style={{ color:'var(--text-muted)', fontSize:'0.68rem', fontWeight:700, textTransform:'uppercase', letterSpacing:'0.8px', marginBottom:4 }}>{s.label}</div>
                <div style={{ fontFamily:'var(--font-display)', fontWeight:900, fontSize:'1.7rem', color:'var(--text)', lineHeight:1.1 }}>
                  {s.value}<span style={{ fontSize:'0.85rem', color:s.colorVar, marginLeft:3, fontWeight:700 }}>{s.unit}</span>
                </div>
              </div>
              <Icons.ChevronRight size={16} style={{ color:'var(--text-faint)', flexShrink:0 }} />
            </div>
          ))}
        </section>

        {/* ═══════════════════════════════════════════════════
            FEATURE STRIP — 4 quick-action cards
            ═══════════════════════════════════════════════════ */}
        <div className="animate-fade-in-up anim-delay-2" style={{ display:'grid', gridTemplateColumns:'repeat(4,1fr)', gap:14 }}>
          {[
            { emoji:'🎡', label:'Spin the Wheel',  sub:'Win XP & power-ups',    action:()=>setShowSpin(true) },
            { emoji:'📦', label:'Mystery Box',      sub:'Open for rare loot',    action:()=>setShowMystery(true) },
            { emoji:'⚔️', label:'Battle Arena',     sub:'2–4 player hot-seat',  action:()=>setGameState('BATTLE_LOBBY') },
            { emoji:'🎤', label:'AI Roast Host',    sub:'Live voice commentary', action:()=>setShowVoice(true) },
          ].map(({ emoji, label, sub, action }) => (
            <button key={label} onClick={action} className="glass quiz-card-hover" style={{ padding:'18px 20px', borderRadius:'var(--radius)', display:'flex', alignItems:'center', gap:14, cursor:'pointer', textAlign:'left', fontFamily:'var(--font)', border:'1px solid var(--border)' }}>
              <span style={{ fontSize:'2rem', flexShrink:0, animation:'butterflyFloat 3s ease-in-out infinite' }}>{emoji}</span>
              <div>
                <div style={{ color:'var(--text)', fontWeight:700, fontSize:'0.88rem' }}>{label}</div>
                <div style={{ color:'var(--text-faint)', fontSize:'0.72rem', marginTop:2 }}>{sub}</div>
              </div>
            </button>
          ))}
        </div>

        {/* ═══════════════════════════════════════════════════
            MAIN 2-COL LAYOUT: Quiz Grid + Sidebar
            ═══════════════════════════════════════════════════ */}
        <main className="animate-fade-in-up anim-delay-3" style={{ display:'grid', gridTemplateColumns:'1fr 340px', gap:24, alignItems:'start' }}>

          {/* ── LEFT: Quiz Grid ── */}
          <div style={{ display:'flex', flexDirection:'column', gap:20 }}>
            {/* Category filter pills */}
            <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between', gap:12, flexWrap:'wrap' }}>
              <h2 style={{ fontFamily:'var(--font-display)', fontWeight:800, fontSize:'1.3rem', color:'var(--text)' }}>
                Select <span className="neon-text">Arena</span>
              </h2>
              <div style={{ display:'flex', gap:6, flexWrap:'wrap' }}>
                {categories.slice(0,9).map(cat => (
                  <button key={cat} onClick={()=>setActiveCategory(cat)} style={{ padding:'6px 16px', borderRadius:99, fontSize:'0.74rem', fontWeight:700, cursor:'pointer', transition:'all 0.2s', background: activeCategory===cat ? 'var(--primary)' : 'var(--surface-2)', color: activeCategory===cat ? '#fff' : 'var(--text-muted)', border:`1px solid ${activeCategory===cat ? 'var(--primary)' : 'var(--border)'}`, fontFamily:'var(--font)', boxShadow: activeCategory===cat ? 'var(--shadow-glow)' : 'none' }}>
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            {/* Quiz cards — 2 columns */}
            {filtered.length === 0 ? (
              <div className="glass" style={{ borderRadius:'var(--radius-lg)', padding:'52px 24px', textAlign:'center', display:'flex', flexDirection:'column', alignItems:'center', gap:14 }}>
                <Icons.SearchX size={52} style={{ color:'var(--text-faint)' }} />
                <h3 style={{ color:'var(--text)', fontWeight:700 }}>No Quizzes Here</h3>
                <button onClick={handleCreatorAccess} className="btn-primary">Open Creator</button>
              </div>
            ) : (
              <div style={{ display:'grid', gridTemplateColumns:'repeat(2,1fr)', gap:16 }}>
                {filtered.map((quiz, idx) => (
                  <div key={quiz.id} className="glass quiz-card-hover" style={{ borderRadius:'var(--radius-lg)', padding:20, display:'flex', flexDirection:'column', gap:14, position:'relative', overflow:'hidden' }}>
                    {/* Category + difficulty badges */}
                    <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between' }}>
                      <span style={{ padding:'4px 11px', borderRadius:8, background:'var(--primary-bg)', border:'1px solid var(--border)', color:'var(--primary)', fontSize:'0.67rem', fontWeight:800, textTransform:'uppercase', letterSpacing:'0.5px' }}>{quiz.category}</span>
                      <span style={{ padding:'3px 10px', borderRadius:8, background:diffBg[quiz.difficulty]||'var(--primary-bg)', fontSize:'0.67rem', fontWeight:800, color:diffColor[quiz.difficulty]||'var(--primary)', letterSpacing:'0.3px' }}>{quiz.difficulty}</span>
                    </div>
                    {/* Icon + title */}
                    <div style={{ display:'flex', alignItems:'flex-start', gap:12 }}>
                      <div style={{ width:44, height:44, borderRadius:13, background:'var(--primary-bg)', border:'1px solid var(--border)', display:'flex', alignItems:'center', justifyContent:'center', color:'var(--primary)', flexShrink:0 }}>
                        {renderIcon(quiz.icon, 21)}
                      </div>
                      <div style={{ flex:1, minWidth:0 }}>
                        <h3 style={{ fontFamily:'var(--font-display)', fontWeight:700, fontSize:'0.95rem', color:'var(--text)', marginBottom:4, whiteSpace:'nowrap', overflow:'hidden', textOverflow:'ellipsis' }}>{quiz.title}</h3>
                        <p style={{ color:'var(--text-muted)', fontSize:'0.74rem', lineHeight:1.5, display:'-webkit-box', WebkitLineClamp:2, WebkitBoxOrient:'vertical', overflow:'hidden' }}>{quiz.description}</p>
                      </div>
                    </div>
                    {/* Footer */}
                    <div style={{ display:'flex', alignItems:'center', gap:10, borderTop:'1px solid var(--border-2)', paddingTop:12, marginTop:'auto' }}>
                      <span style={{ display:'flex', alignItems:'center', gap:4, color:'var(--text-faint)', fontSize:'0.71rem' }}><Icons.HelpCircle size={12}/>{quiz.questions.length} Qs</span>
                      <span style={{ display:'flex', alignItems:'center', gap:4, color:'var(--text-faint)', fontSize:'0.71rem' }}><Icons.Clock size={12}/>{quiz.timePerQuestion}s</span>
                      <button onClick={()=>selectQuiz(quiz.id)} className="btn-primary" style={{ marginLeft:'auto', padding:'8px 20px', fontSize:'0.78rem', borderRadius:10 }}>
                        <Icons.Play size={13} fill="currentColor"/> Play
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* ── RIGHT: Sidebar ── */}
          <div style={{ display:'flex', flexDirection:'column', gap:16, position:'sticky', top:24 }}>
            {/* Avatar card */}
            <div className="glass" style={{ borderRadius:'var(--radius-lg)', padding:20, display:'flex', flexDirection:'column', gap:14 }}>
              <div style={{ display:'flex', alignItems:'center', gap:12 }}>
                <div style={{ width:54, height:54, borderRadius:'50%', background: savedAvatar?.bgColor || 'var(--grad-1)', display:'flex', alignItems:'center', justifyContent:'center', fontSize:'1.9rem', flexShrink:0, boxShadow:'var(--shadow-md)', border:'3px solid var(--surface-3)' }}>
                  {savedAvatar?.face || '🦋'}
                </div>
                <div style={{ flex:1, minWidth:0 }}>
                  <div style={{ fontFamily:'var(--font-display)', fontWeight:800, fontSize:'1rem', color:'var(--text)' }}>{savedAvatar?.name || 'durga'}</div>
                  <div style={{ fontSize:'0.72rem', fontWeight:700, color:'var(--primary)', marginTop:2 }}>🦋 {savedAvatar?.badge || 'Genius'}</div>
                </div>
              </div>
              <button onClick={()=>setShowAvatar(true)} className="btn-ghost" style={{ width:'100%', justifyContent:'center', gap:7, fontSize:'0.82rem' }}>
                <Icons.Palette size={14}/> Customize Avatar
              </button>
            </div>

            {/* Creator CTA */}
            <div className="glass" style={{ borderRadius:'var(--radius-lg)', padding:20, display:'flex', flexDirection:'column', gap:12 }}>
              <div style={{ width:42, height:42, borderRadius:12, background:'var(--coral-bg)', border:'1px solid var(--border)', display:'flex', alignItems:'center', justifyContent:'center' }}>
                <Icons.Wand2 size={20} style={{color:'var(--coral)'}} />
              </div>
              <h3 style={{ fontFamily:'var(--font-display)', fontWeight:800, fontSize:'0.95rem', color:'var(--text)', marginBottom:2 }}>Quiz Creator Studio</h3>
              <p style={{ color:'var(--text-muted)', fontSize:'0.76rem', lineHeight:1.55 }}>Build your own quiz with unlimited questions and custom themes.</p>
              <button onClick={handleCreatorAccess} className="btn-primary" style={{ width:'100%', justifyContent:'center', borderRadius:12 }}>
                Create New Quiz
              </button>
            </div>

            {/* Recent history */}
            <div className="glass" style={{ borderRadius:'var(--radius-lg)', overflow:'hidden' }}>
              <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between', padding:'16px 18px', borderBottom:'1px solid var(--border-2)' }}>
                <div style={{ display:'flex', alignItems:'center', gap:8 }}>
                  <Icons.History size={15} style={{color:'var(--primary)'}}/>
                  <h3 style={{ fontFamily:'var(--font-display)', fontWeight:700, fontSize:'0.9rem', color:'var(--text)' }}>Recent Attempts</h3>
                </div>
                {stats.history.length > 0 && (
                  <button onClick={resetStats} style={{ background:'none', border:'none', color:'var(--text-faint)', fontSize:'0.7rem', fontWeight:600, cursor:'pointer', display:'flex', alignItems:'center', gap:3, fontFamily:'var(--font)' }}>
                    <Icons.Trash2 size={11}/> Clear
                  </button>
                )}
              </div>
              <div style={{ maxHeight:300, overflowY:'auto', padding:'8px 0' }}>
                {stats.history.length === 0 ? (
                  <p style={{ color:'var(--text-faint)', fontSize:'0.78rem', textAlign:'center', padding:'24px 16px', lineHeight:1.6 }}>No attempts yet.<br/>Play your first quiz!</p>
                ) : stats.history.slice(0,20).map((rec, i) => (
                  <div key={i} style={{ display:'flex', alignItems:'center', justifyContent:'space-between', padding:'10px 18px', borderBottom:'1px solid var(--border-2)' }}>
                    <div style={{ minWidth:0 }}>
                      <div style={{ color:'var(--text)', fontSize:'0.8rem', fontWeight:600, whiteSpace:'nowrap', overflow:'hidden', textOverflow:'ellipsis', maxWidth:160 }}>{rec.quizTitle}</div>
                      <div style={{ color:'var(--text-faint)', fontSize:'0.67rem', marginTop:1 }}>{rec.date}</div>
                    </div>
                    <div style={{ textAlign:'right', flexShrink:0 }}>
                      <div style={{ color:'var(--primary)', fontSize:'0.8rem', fontWeight:800 }}>{rec.score} XP</div>
                      <div style={{ fontSize:'0.67rem', fontWeight:700, color: rec.accuracy>=80?'var(--success)':rec.accuracy>=50?'var(--gold)':'var(--coral)' }}>{rec.accuracy}%</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </main>

        <footer style={{ textAlign:'center', color:'var(--text-faint)', fontSize:'0.68rem', paddingBottom:8, position:'relative', zIndex:1 }}>
          © 2026 QuizMaster 3.0 · 🌅 Sunset Edition
        </footer>
      </div>
    </div>
  );
}
