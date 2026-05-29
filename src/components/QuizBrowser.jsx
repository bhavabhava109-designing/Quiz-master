import React, { useState, useMemo } from 'react';
import * as Icons from 'lucide-react';
import { useQuiz } from '../context/QuizContext';

const DIFF_COLORS = { easy: 'var(--success)', medium: 'var(--gold)', hard: 'var(--danger)' };
const DIFF_BG = { easy: 'var(--success-bg)', medium: 'var(--gold-bg)', hard: 'var(--danger-bg)' };

export default function QuizBrowser() {
  const { quizzes, selectQuiz, setGameState } = useQuiz();
  const [search, setSearch] = useState('');
  const [filterCat, setFilterCat] = useState('all');
  const [filterDiff, setFilterDiff] = useState('all');
  const [sort, setSort] = useState('newest');

  const categories = useMemo(() => {
    const cats = new Set(quizzes.map(q => q.category).filter(Boolean));
    return ['all', ...Array.from(cats)];
  }, [quizzes]);

  const filtered = useMemo(() => {
    let list = [...quizzes];
    if (search.trim()) {
      const s = search.toLowerCase();
      list = list.filter(q => q.title.toLowerCase().includes(s) || q.category?.toLowerCase().includes(s));
    }
    if (filterCat !== 'all') list = list.filter(q => q.category === filterCat);
    if (filterDiff !== 'all') list = list.filter(q => q.difficulty === filterDiff);
    if (sort === 'az') list.sort((a, b) => a.title.localeCompare(b.title));
    if (sort === 'questions') list.sort((a, b) => (b.questions?.length || 0) - (a.questions?.length || 0));
    return list;
  }, [quizzes, search, filterCat, filterDiff, sort]);

  const handlePlay = (quiz) => { selectQuiz(quiz); };

  return (
    <div style={{ minHeight: '100vh', padding: '24px 20px 60px', maxWidth: 1100, margin: '0 auto' }}>
      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 28, flexWrap: 'wrap', gap: 12 }}>
        <div>
          <button onClick={() => setGameState('DASHBOARD')} className="btn-ghost" style={{ marginBottom: 8, padding: '6px 14px', fontSize: '0.78rem' }}>
            <Icons.ArrowLeft size={14} /> Back
          </button>
          <h1 style={{ fontFamily: 'var(--font-display)', fontWeight: 900, fontSize: '2rem', color: 'var(--text)' }}>
            📚 Quiz <span style={{ color: 'var(--primary)' }}>Library</span>
          </h1>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.88rem', marginTop: 4 }}>{filtered.length} quizzes available</p>
        </div>
      </div>

      {/* Search + Filters */}
      <div className="glass" style={{ borderRadius: 'var(--radius-lg)', padding: '18px 20px', marginBottom: 24, display: 'flex', gap: 12, flexWrap: 'wrap', alignItems: 'center', border: '1px solid var(--border)' }}>
        <div style={{ position: 'relative', flex: '1 1 240px' }}>
          <Icons.Search size={16} style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)', color: 'var(--text-faint)' }} />
          <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search quizzes..."
            style={{ width: '100%', padding: '10px 12px 10px 38px', borderRadius: 'var(--radius)', border: '1px solid var(--input-border)', background: 'var(--input-bg)', color: 'var(--text)', fontFamily: 'var(--font)', fontSize: '0.85rem', outline: 'none', boxSizing: 'border-box' }} />
        </div>
        <select value={filterCat} onChange={e => setFilterCat(e.target.value)}
          style={{ padding: '10px 14px', borderRadius: 'var(--radius)', border: '1px solid var(--input-border)', background: 'var(--select-bg)', color: 'var(--text)', fontFamily: 'var(--font)', fontSize: '0.82rem', cursor: 'pointer' }}>
          {categories.map(c => <option key={c} value={c}>{c === 'all' ? '🏷️ All Categories' : c}</option>)}
        </select>
        <select value={filterDiff} onChange={e => setFilterDiff(e.target.value)}
          style={{ padding: '10px 14px', borderRadius: 'var(--radius)', border: '1px solid var(--input-border)', background: 'var(--select-bg)', color: 'var(--text)', fontFamily: 'var(--font)', fontSize: '0.82rem', cursor: 'pointer' }}>
          <option value="all">⚡ All Levels</option>
          <option value="easy">🟢 Easy</option>
          <option value="medium">🟡 Medium</option>
          <option value="hard">🔴 Hard</option>
        </select>
        <select value={sort} onChange={e => setSort(e.target.value)}
          style={{ padding: '10px 14px', borderRadius: 'var(--radius)', border: '1px solid var(--input-border)', background: 'var(--select-bg)', color: 'var(--text)', fontFamily: 'var(--font)', fontSize: '0.82rem', cursor: 'pointer' }}>
          <option value="newest">🕐 Newest</option>
          <option value="az">🔤 A-Z</option>
          <option value="questions">📊 Most Questions</option>
        </select>
      </div>

      {/* Quiz Grid */}
      {filtered.length === 0 ? (
        <div className="glass" style={{ textAlign: 'center', padding: '60px 20px', borderRadius: 'var(--radius-xl)', border: '1px solid var(--border)' }}>
          <div style={{ fontSize: '3rem', marginBottom: 12 }}>🔍</div>
          <h3 style={{ fontFamily: 'var(--font-display)', color: 'var(--text)', fontWeight: 800 }}>No quizzes found</h3>
          <p style={{ color: 'var(--text-muted)', marginTop: 6 }}>Try adjusting your filters</p>
        </div>
      ) : (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: 18 }}>
          {filtered.map((quiz, i) => (
            <div key={quiz.id || i} className="glass" style={{
              borderRadius: 'var(--radius-lg)', padding: '22px 20px', border: '1px solid var(--border)',
              cursor: 'pointer', transition: 'all 0.25s cubic-bezier(0.16,1,0.3,1)',
              display: 'flex', flexDirection: 'column', gap: 14,
            }}
              onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-4px)'; e.currentTarget.style.boxShadow = 'var(--shadow-lg)'; }}
              onMouseLeave={e => { e.currentTarget.style.transform = ''; e.currentTarget.style.boxShadow = ''; }}
              onClick={() => handlePlay(quiz)}
            >
              {/* Icon + Category */}
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <div style={{ width: 48, height: 48, borderRadius: 'var(--radius)', background: 'var(--primary-bg)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.5rem' }}>
                  {quiz.icon || '📝'}
                </div>
                <div style={{ display: 'flex', gap: 6 }}>
                  {quiz.difficulty && (
                    <span style={{ padding: '3px 10px', borderRadius: 99, fontSize: '0.68rem', fontWeight: 800, background: DIFF_BG[quiz.difficulty] || 'var(--gold-bg)', color: DIFF_COLORS[quiz.difficulty] || 'var(--gold)', border: `1px solid ${DIFF_COLORS[quiz.difficulty] || 'var(--gold)'}30`, textTransform: 'uppercase' }}>
                      {quiz.difficulty}
                    </span>
                  )}
                </div>
              </div>

              {/* Title + Desc */}
              <div>
                <h3 style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: '1.1rem', color: 'var(--text)', marginBottom: 4 }}>{quiz.title}</h3>
                {quiz.category && <p style={{ color: 'var(--primary)', fontSize: '0.75rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.5px' }}>{quiz.category}</p>}
              </div>

              {/* Stats */}
              <div style={{ display: 'flex', gap: 16, borderTop: '1px solid var(--border)', paddingTop: 12, marginTop: 'auto' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 4, color: 'var(--text-muted)', fontSize: '0.78rem' }}>
                  <Icons.HelpCircle size={14} /> {quiz.questions?.length || 0} Qs
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 4, color: 'var(--text-muted)', fontSize: '0.78rem' }}>
                  <Icons.Clock size={14} /> {quiz.timePerQuestion || 15}s
                </div>
              </div>

              {/* Play button */}
              <button className="btn-primary" style={{ width: '100%', padding: '11px', fontSize: '0.85rem', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8 }}>
                <Icons.Play size={16} /> Start Quiz
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
