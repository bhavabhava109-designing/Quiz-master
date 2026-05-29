import React, { useState, useEffect } from 'react';
import * as Icons from 'lucide-react';
import {
  setVoiceEnabled, setVoiceVolume, setVoiceRate, setVoicePitch, setVoiceGender,
  speak, getVoiceEnabled, getVoiceVolume, getVoiceGender, getAvailableVoices, initVoice,
} from '../utils/voiceHost';

const ROAST_SAMPLES = [
  { type: 'correct',      emoji: '✅', label: 'Correct Answer'  },
  { type: 'wrong',        emoji: '❌', label: 'Wrong Answer'    },
  { type: 'streak3',      emoji: '🔥', label: '3× Streak Combo' },
  { type: 'streak5',      emoji: '👑', label: '5× Streak King'  },
  { type: 'timeout',      emoji: '⏰', label: 'Time Expired'    },
  { type: 'start',        emoji: '🚀', label: 'Quiz Start'      },
];

const GENDER_OPTIONS = [
  {
    id: 'female',
    emoji: '👩',
    label: 'Female',
    sub: 'Sassy & Sharp',
    color: '#ff006e',
    border: 'rgba(255,0,110,0.35)',
    bg: 'rgba(255,0,110,0.10)',
    pitchHint: 'Higher pitch · Expressive',
  },
  {
    id: 'male',
    emoji: '👨',
    label: 'Male',
    sub: 'Deep & Bold',
    color: '#06d6ff',
    border: 'rgba(6,214,255,0.35)',
    bg: 'rgba(6,214,255,0.10)',
    pitchHint: 'Lower pitch · Authoritative',
  },
  {
    id: 'auto',
    emoji: '🤖',
    label: 'Auto',
    sub: 'Browser Default',
    color: '#8b5cf6',
    border: 'rgba(139,92,246,0.35)',
    bg: 'rgba(139,92,246,0.10)',
    pitchHint: 'System default voice',
  },
];

export default function VoiceHostPanel({ onClose }) {
  const [voiceOn,  setVoiceOn]  = useState(getVoiceEnabled());
  const [vol,      setVol]      = useState(getVoiceVolume());
  const [rate,     setRate]     = useState(1.05);
  const [pitch,    setPitch]    = useState(1.12);
  const [genderSel,setGenderSel]= useState(getVoiceGender() || 'female');
  const [speaking, setSpeaking] = useState(null);
  const [availVoices, setAvailVoices] = useState([]);

  useEffect(() => {
    initVoice();
    // Load available voices after a brief delay (they may not be ready immediately)
    const load = () => setAvailVoices(getAvailableVoices());
    load();
    const id = setTimeout(load, 600);
    window.speechSynthesis?.addEventListener('voiceschanged', load);
    return () => {
      clearTimeout(id);
      window.speechSynthesis?.removeEventListener('voiceschanged', load);
    };
  }, []);

  const handleToggle = () => {
    const next = !voiceOn;
    setVoiceOn(next);
    setVoiceEnabled(next);
  };

  const handleGender = (g) => {
    setGenderSel(g);
    setVoiceGender(g);
    // Auto-adjust pitch suggestion per gender
    if (g === 'female') { setPitch(1.2); setVoicePitch(1.2); }
    if (g === 'male')   { setPitch(0.9); setVoicePitch(0.9); }
    if (g === 'auto')   { setPitch(1.0); setVoicePitch(1.0); }
  };

  const handleVol = (v) => { setVol(v); setVoiceVolume(v); };
  const handleRate = (v) => { setRate(v); setVoiceRate(v); };
  const handlePitch = (v) => { setPitch(v); setVoicePitch(v); };

  const handleSample = (type) => {
    if (!voiceOn) return;
    setSpeaking(type);
    speak(type);
    setTimeout(() => setSpeaking(null), 3800);
  };

  const selectedGender = GENDER_OPTIONS.find(g => g.id === genderSel) || GENDER_OPTIONS[0];
  const femaleVoices = availVoices.filter(v => v.gender === 'female');
  const maleVoices   = availVoices.filter(v => v.gender === 'male');

  return (
    <div style={{ position:'fixed', inset:0, background:'var(--overlay)', backdropFilter:'blur(12px)', zIndex:1000, display:'flex', alignItems:'center', justifyContent:'center', fontFamily:'var(--font)', padding:20, overflowY:'auto' }}>
      <div className="glass-bright animate-scale-in" style={{ maxWidth:580, width:'100%', borderRadius:28, border:'1px solid var(--border)', boxShadow:'var(--shadow-lg)', margin:'auto', overflow:'hidden' }}>

        {/* ── Header ── */}
        <div style={{ padding:'22px 26px', borderBottom:'1px solid var(--border-2)', background:'var(--primary-bg)', display:'flex', alignItems:'center', justifyContent:'space-between' }}>
          <div style={{ display:'flex', alignItems:'center', gap:12 }}>
            <div style={{ width:44, height:44, borderRadius:13, background:'var(--primary-bg)', border:'1px solid var(--border)', display:'flex', alignItems:'center', justifyContent:'center', fontSize:'1.35rem', boxShadow:'var(--shadow-glow)' }}>
              🎙️
            </div>
            <div>
              <h2 style={{ fontFamily:'var(--font-display)', fontWeight:900, fontSize:'1.2rem', color:'var(--text)' }}>
                AI <span className="neon-text">Roast Host</span>
              </h2>
              <p style={{ color:'var(--text-faint)', fontSize:'0.72rem', marginTop:2 }}>Voice commentary · Web Speech API</p>
            </div>
          </div>
          <button onClick={onClose} className="btn-ghost" style={{ padding:'7px 11px' }}>
            <Icons.X size={16}/>
          </button>
        </div>

        <div style={{ padding:'24px 26px', display:'flex', flexDirection:'column', gap:22 }}>

          {/* ── Master toggle ── */}
          <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between', padding:'16px 18px', borderRadius:16, background: voiceOn ? 'var(--primary-bg)' : 'var(--surface-2)', border:`1px solid ${voiceOn ? 'var(--border-focus)' : 'var(--border)'}`, transition:'all 0.25s' }}>
            <div style={{ display:'flex', alignItems:'center', gap:12 }}>
              <span style={{ fontSize:'1.6rem' }}>{voiceOn ? '🎤' : '🔇'}</span>
              <div>
                <div style={{ color:'var(--text)', fontWeight:700, fontSize:'0.92rem' }}>Roast Host Voice</div>
                <div style={{ color:'var(--text-faint)', fontSize:'0.72rem', marginTop:2 }}>{voiceOn ? `${selectedGender.emoji} ${selectedGender.label} voice is active — ready to roast!` : 'Voice commentary disabled'}</div>
              </div>
            </div>
            {/* Toggle pill */}
            <button onClick={handleToggle} style={{ width:56, height:30, borderRadius:99, background: voiceOn ? 'var(--primary)' : 'var(--surface-2)', border:'none', cursor:'pointer', position:'relative', transition:'all 0.25s', boxShadow: voiceOn ? 'var(--shadow-glow)' : 'none', flexShrink:0 }}>
              <div style={{ position:'absolute', top:3, left: voiceOn ? 29 : 3, width:24, height:24, borderRadius:'50%', background:'#fff', transition:'left 0.25s cubic-bezier(0.16,1,0.3,1)', boxShadow:'0 2px 6px rgba(0,0,0,0.35)' }} />
            </button>
          </div>

          {/* ── Gender selector ── */}
          <div style={{ opacity: voiceOn ? 1 : 0.4, pointerEvents: voiceOn ? 'all' : 'none', transition:'opacity 0.25s' }}>
            <p style={{ color:'var(--text-muted)', fontSize:'0.72rem', fontWeight:700, textTransform:'uppercase', letterSpacing:'0.8px', marginBottom:12, display:'flex', alignItems:'center', gap:6 }}>
              <Icons.Users size={13}/> Voice Gender
            </p>
            <div style={{ display:'grid', gridTemplateColumns:'repeat(3,1fr)', gap:10 }}>
              {GENDER_OPTIONS.map(g => (
                <button
                  key={g.id}
                  onClick={() => handleGender(g.id)}
                  style={{ padding:'14px 10px', borderRadius:15, display:'flex', flexDirection:'column', alignItems:'center', gap:7, cursor:'pointer', fontFamily:'var(--font)', transition:'all 0.22s cubic-bezier(0.16,1,0.3,1)', background: genderSel===g.id ? g.bg : 'var(--surface-2)', border:`2px solid ${genderSel===g.id ? g.border : 'var(--border)'}`, transform: genderSel===g.id ? 'scale(1.04)' : 'scale(1)', boxShadow: genderSel===g.id ? `0 0 22px ${g.color}30` : 'none' }}
                >
                  <span style={{ fontSize:'1.7rem', filter: genderSel===g.id ? `drop-shadow(0 0 10px ${g.color}80)` : 'none' }}>{g.emoji}</span>
                  <div style={{ textAlign:'center' }}>
                    <div style={{ fontWeight:800, fontSize:'0.88rem', color: genderSel===g.id ? g.color : 'var(--text-muted)' }}>{g.label}</div>
                    <div style={{ fontSize:'0.68rem', color:'var(--text-faint)', marginTop:2 }}>{g.sub}</div>
                  </div>
                  {genderSel===g.id && (
                    <div style={{ padding:'2px 8px', borderRadius:99, background:`${g.color}18`, border:`1px solid ${g.color}40`, fontSize:'0.6rem', fontWeight:800, color:g.color }}>
                      ACTIVE
                    </div>
                  )}
                </button>
              ))}
            </div>
            {/* Pitch hint */}
            <p style={{ color:'var(--text-faint)', fontSize:'0.7rem', marginTop:8, textAlign:'center' }}>
              {selectedGender.pitchHint}
            </p>
          </div>

          {/* ── Controls (shown only when voice on) ── */}
          <div style={{ display:'flex', flexDirection:'column', gap:16, opacity: voiceOn ? 1 : 0.4, pointerEvents: voiceOn ? 'all' : 'none', transition:'opacity 0.25s' }}>
            {/* Volume */}
            <div>
              <div style={{ display:'flex', justifyContent:'space-between', marginBottom:8 }}>
                <label style={{ color:'var(--text-muted)', fontSize:'0.72rem', fontWeight:700, textTransform:'uppercase', letterSpacing:'0.5px', display:'flex', alignItems:'center', gap:6 }}>
                  <Icons.Volume2 size={12}/> Volume
                </label>
                <span style={{ color:'var(--primary)', fontWeight:800, fontSize:'0.82rem' }}>{Math.round(vol*100)}%</span>
              </div>
              <input type="range" min="0" max="1" step="0.05" value={vol} onChange={e=>handleVol(Number(e.target.value))} style={{ width:'100%', accentColor:'#8b5cf6', cursor:'pointer', height:4 }}/>
            </div>

            {/* Speed */}
            <div>
              <div style={{ display:'flex', justifyContent:'space-between', marginBottom:8 }}>
                <label style={{ color:'var(--text-muted)', fontSize:'0.72rem', fontWeight:700, textTransform:'uppercase', letterSpacing:'0.5px', display:'flex', alignItems:'center', gap:6 }}>
                  <Icons.Gauge size={12}/> Speed
                </label>
                <span style={{ color:'var(--teal)', fontWeight:800, fontSize:'0.82rem' }}>{rate.toFixed(2)}×</span>
              </div>
              <input type="range" min="0.65" max="1.6" step="0.05" value={rate} onChange={e=>handleRate(Number(e.target.value))} style={{ width:'100%', accentColor:'#06d6ff', cursor:'pointer', height:4 }}/>
            </div>

            {/* Pitch */}
            <div>
              <div style={{ display:'flex', justifyContent:'space-between', marginBottom:8 }}>
                <label style={{ color:'var(--text-muted)', fontSize:'0.72rem', fontWeight:700, textTransform:'uppercase', letterSpacing:'0.5px', display:'flex', alignItems:'center', gap:6 }}>
                  <Icons.Music size={12}/> Pitch
                </label>
                <span style={{ color:'var(--coral)', fontWeight:800, fontSize:'0.82rem' }}>{pitch.toFixed(2)}</span>
              </div>
              <input type="range" min="0.5" max="2.0" step="0.05" value={pitch} onChange={e=>handlePitch(Number(e.target.value))} style={{ width:'100%', accentColor:'#ff006e', cursor:'pointer', height:4 }}/>
            </div>
          </div>

          {/* ── Sample buttons ── */}
          <div style={{ opacity: voiceOn ? 1 : 0.4, pointerEvents: voiceOn ? 'all' : 'none', transition:'opacity 0.25s' }}>
            <p style={{ color:'#64748b', fontSize:'0.72rem', fontWeight:700, textTransform:'uppercase', letterSpacing:'0.8px', marginBottom:12, display:'flex', alignItems:'center', gap:6 }}>
              <Icons.Mic size={13}/> Preview Roast Lines
            </p>
            <div style={{ display:'grid', gridTemplateColumns:'repeat(2,1fr)', gap:9 }}>
              {ROAST_SAMPLES.map(({ type, emoji, label }) => (
                <button
                  key={type}
                  onClick={() => handleSample(type)}
                  style={{ display:'flex', alignItems:'center', gap:10, padding:'11px 13px', borderRadius:12, background: speaking===type ? `${selectedGender.color}12` : 'var(--surface-2)', border:`1px solid ${speaking===type ? selectedGender.border : 'var(--border)'}`, cursor:'pointer', transition:'all 0.2s', fontFamily:'var(--font)', animation: speaking===type ? 'pulseGlow 0.8s ease-in-out infinite' : 'none' }}
                >
                  <span style={{ fontSize:'1.2rem' }}>{emoji}</span>
                  <div style={{ textAlign:'left' }}>
                    <div style={{ fontWeight:700, fontSize:'0.8rem', color: speaking===type ? selectedGender.color : 'var(--text-2)' }}>{label}</div>
                    <div style={{ fontSize:'0.66rem', color:'var(--text-faint)', marginTop:1 }}>{speaking===type ? `🔊 ${selectedGender.emoji} Speaking…` : 'Click to preview'}</div>
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* ── Available voices info ── */}
          {availVoices.length > 0 && (
            <div style={{ padding:'12px 15px', borderRadius:13, background:'var(--surface-2)', border:'1px solid var(--border)' }}>
              <p style={{ color:'var(--text-muted)', fontSize:'0.72rem', fontWeight:700, marginBottom:8 }}>🎙 Detected English Voices</p>
              <div style={{ display:'flex', gap:6, flexWrap:'wrap' }}>
                <span style={{ padding:'3px 9px', borderRadius:99, background:'rgba(255,0,110,0.10)', border:'1px solid rgba(255,0,110,0.25)', fontSize:'0.66rem', fontWeight:700, color:'#ff4d8d' }}>
                  👩 {femaleVoices.length} Female
                </span>
                <span style={{ padding:'3px 9px', borderRadius:99, background:'rgba(6,214,255,0.10)', border:'1px solid rgba(6,214,255,0.25)', fontSize:'0.66rem', fontWeight:700, color:'#06d6ff' }}>
                  👨 {maleVoices.length} Male
                </span>
                <span style={{ padding:'3px 9px', borderRadius:99, background:'var(--surface-2)', border:'1px solid var(--border)', fontSize:'0.66rem', fontWeight:600, color:'var(--text-muted)' }}>
                  {availVoices.length} total
                </span>
              </div>
            </div>
          )}

          {/* ── Browser note ── */}
          <div style={{ padding:'12px 15px', borderRadius:13, background:'var(--gold-bg)', border:'1px solid var(--border)' }}>
            <p style={{ color:'var(--text-muted)', fontSize:'0.72rem', lineHeight:1.65 }}>
              <span style={{ color:'var(--gold)', fontWeight:700 }}>💡 Tip: </span>
              Chrome & Edge have the best female voices (Google UK English Female, Microsoft Zira). The host automatically roasts you as you play — turn it on and enjoy!
            </p>
          </div>

        </div>
      </div>
    </div>
  );
}
