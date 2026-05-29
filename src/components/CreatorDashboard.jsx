import React from 'react';
import * as Icons from 'lucide-react';
import { useQuiz } from '../context/QuizContext';

export default function CreatorDashboard() {
  const { customQuizzes, setGameState, saveCustomQuiz } = useQuiz();

  const totalQuestions = customQuizzes.reduce((sum, q) => sum + (q.questions?.length || 0), 0);

  const handleDelete = (quizId) => {
    if (confirm('Are you sure you want to delete this quiz?')) {
      // Create a copy of current customQuizzes without this one,
      // and call saveCustomQuiz for each remaining to overwrite, OR
      // we need to access setCustomQuizzes directly.
      // Since QuizContext exports saveCustomQuiz which APPENDS or UPDATES, 
      // the best way in this simplified version is to pass a special signal or rely on a delete function.
      // We will assume `saveCustomQuiz` can handle updates, but we need a way to delete. 
      // For now, we'll implement a basic filter and localStorage update directly to bypass limitations.
      
      const updated = customQuizzes.filter(q => q.id !== quizId);
      localStorage.setItem('qm_custom_quizzes', JSON.stringify(updated));
      // Force reload to reflect state (in a real app we'd add deleteCustomQuiz to context)
      window.location.reload(); 
    }
  };

  return (
    <div style={{ minHeight: '100vh', padding: '24px 20px 60px', maxWidth: 1000, margin: '0 auto' }}>
      
      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 32, flexWrap: 'wrap', gap: 16 }}>
        <div>
          <button onClick={() => setGameState('DASHBOARD')} className="btn-ghost" style={{ marginBottom: 12, padding: '6px 14px', fontSize: '0.78rem' }}>
            <Icons.ArrowLeft size={14} /> Back
          </button>
          <h1 style={{ fontFamily: 'var(--font-display)', fontWeight: 900, fontSize: '2.2rem', color: 'var(--text)' }}>
            Creator <span style={{ color: 'var(--primary)' }}>Studio</span>
          </h1>
          <p style={{ color: 'var(--text-muted)', marginTop: 4 }}>Manage your custom quizzes</p>
        </div>
        
        <button onClick={() => setGameState('CREATOR')} className="btn-primary" style={{ padding: '12px 20px', display: 'flex', alignItems: 'center', gap: 8, fontSize: '0.95rem' }}>
          <Icons.Plus size={18} /> Create New Quiz
        </button>
      </div>

      {/* Stats row */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 16, marginBottom: 32 }}>
        <div className="glass" style={{ padding: '20px', borderRadius: 'var(--radius-lg)', border: '1px solid var(--border)' }}>
          <div style={{ color: 'var(--text-muted)', fontSize: '0.85rem', fontWeight: 700, textTransform: 'uppercase', marginBottom: 8 }}>Total Quizzes</div>
          <div style={{ fontFamily: 'var(--font-display)', fontWeight: 900, fontSize: '2rem', color: 'var(--text)' }}>{customQuizzes.length}</div>
        </div>
        <div className="glass" style={{ padding: '20px', borderRadius: 'var(--radius-lg)', border: '1px solid var(--border)' }}>
          <div style={{ color: 'var(--text-muted)', fontSize: '0.85rem', fontWeight: 700, textTransform: 'uppercase', marginBottom: 8 }}>Total Questions</div>
          <div style={{ fontFamily: 'var(--font-display)', fontWeight: 900, fontSize: '2rem', color: 'var(--text)' }}>{totalQuestions}</div>
        </div>
      </div>

      {/* Quiz Grid */}
      <div>
        <h3 style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: '1.2rem', color: 'var(--text)', marginBottom: 16 }}>My Quizzes</h3>
        
        {customQuizzes.length === 0 ? (
          <div className="glass" style={{ textAlign: 'center', padding: '60px 20px', borderRadius: 'var(--radius-xl)', border: '1px dashed var(--border)' }}>
            <div style={{ fontSize: '3rem', marginBottom: 16 }}>📝</div>
            <h4 style={{ fontFamily: 'var(--font-display)', color: 'var(--text)', fontWeight: 800, fontSize: '1.2rem' }}>No quizzes yet</h4>
            <p style={{ color: 'var(--text-muted)', marginTop: 8, marginBottom: 20 }}>Create your first quiz and share it with the world!</p>
            <button onClick={() => setGameState('CREATOR')} className="btn-primary" style={{ padding: '10px 20px' }}>
              Create Quiz
            </button>
          </div>
        ) : (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: 20 }}>
            {customQuizzes.map(quiz => (
              <div key={quiz.id} className="glass" style={{ borderRadius: 'var(--radius-lg)', padding: '20px', border: '1px solid var(--border)', display: 'flex', flexDirection: 'column', gap: 16 }}>
                
                <div style={{ display: 'flex', gap: 16 }}>
                  <div style={{ width: 56, height: 56, borderRadius: 'var(--radius)', background: 'var(--primary-bg)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.8rem', flexShrink: 0 }}>
                    {quiz.icon || '📝'}
                  </div>
                  <div>
                    <h4 style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: '1.1rem', color: 'var(--text)', marginBottom: 4 }}>{quiz.title}</h4>
                    <p style={{ color: 'var(--primary)', fontSize: '0.75rem', fontWeight: 700, textTransform: 'uppercase' }}>{quiz.category || 'Custom'}</p>
                  </div>
                </div>

                <div style={{ display: 'flex', gap: 16, color: 'var(--text-muted)', fontSize: '0.85rem' }}>
                  <span style={{ display: 'flex', alignItems: 'center', gap: 4 }}><Icons.HelpCircle size={14} /> {quiz.questions?.length || 0} Qs</span>
                  <span style={{ display: 'flex', alignItems: 'center', gap: 4 }}><Icons.Clock size={14} /> {quiz.timePerQuestion || 15}s</span>
                </div>

                <div style={{ display: 'flex', gap: 12, marginTop: 'auto', paddingTop: 16, borderTop: '1px solid var(--border)' }}>
                  <button className="btn-ghost" style={{ flex: 1, padding: '8px', fontSize: '0.85rem', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6, color: 'var(--text)' }}>
                    <Icons.Edit2 size={14} /> Edit
                  </button>
                  <button onClick={() => handleDelete(quiz.id)} className="btn-ghost" style={{ flex: 1, padding: '8px', fontSize: '0.85rem', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6, color: 'var(--danger)', background: 'var(--danger-bg)' }}>
                    <Icons.Trash2 size={14} /> Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
