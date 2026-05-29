import React from 'react';
import { Trophy, Award, CheckSquare, RotateCcw, Home, Sparkles } from 'lucide-react';

export default function Result({ score, totalQuestions, correctAnswers, onRestart, onGoHome }) {
  const accuracy = Math.round((correctAnswers / totalQuestions) * 100);

  // Compute performance messages
  let headerTitle = "Spectacular Attempt!";
  let feedBackMsg = "You have an excellent grasp of React concepts. Keep sharpening your skills!";
  let themeClass = "gold-result-glow";

  if (accuracy === 100) {
    headerTitle = "Perfect Mastery! 🏆";
    feedBackMsg = "Unbelievable! You answered every single question flawlessly. An absolute React Grandmaster!";
    themeClass = "indigo-result-glow";
  } else if (accuracy >= 80) {
    headerTitle = "Outstanding Achievement! 🌟";
    feedBackMsg = "Brilliant job! You have deeply understood hooks, state, and rendering structures.";
    themeClass = "emerald-result-glow";
  } else if (accuracy >= 50) {
    headerTitle = "Competent Builder! ⚔️";
    feedBackMsg = "Solid work! A few more revisions and you will easily claim perfect marks.";
    themeClass = "amber-result-glow";
  } else {
    headerTitle = "Apprentice Scholar! 🎓";
    feedBackMsg = "Failure is the parent of success. Review the insights, study React hooks, and try again!";
    themeClass = "rose-result-glow";
  }

  return (
    <div className={`result-container ${themeClass} animate-fade-in`}>
      {/* Visual Ribbon decoration */}
      <div className="result-header-card glass-panel">
        <div className="header-decoration-gradient"></div>
        <div className="result-badge-icon">
          <Trophy className="trophy-vfx-icon" size={32} />
        </div>
        <span className="results-pre-heading">Evaluation Finished</span>
        <h2>{headerTitle}</h2>
        <p className="results-feedback-desc">{feedBackMsg}</p>
      </div>

      {/* Grid of Results breakdown stats */}
      <div className="results-metrics-grid animate-slide-up-1">
        <div className="result-stat-tile glass-panel">
          <Award className="tile-ic accent-indigo" size={18} />
          <div className="tile-txt">
            <span className="tile-lbl">Accuracy Obtained</span>
            <span className="tile-val">{accuracy}%</span>
          </div>
        </div>

        <div className="result-stat-tile glass-panel">
          <CheckSquare className="tile-ic accent-emerald" size={18} />
          <div className="tile-txt">
            <span className="tile-lbl">Correct Answers</span>
            <span className="tile-val">{correctAnswers} / {totalQuestions}</span>
          </div>
        </div>

        <div className="result-stat-tile glass-panel">
          <Sparkles className="tile-ic accent-amber" size={18} />
          <div className="tile-txt">
            <span className="tile-lbl">Total Score</span>
            <span className="tile-val">{score} pts</span>
          </div>
        </div>
      </div>

      {/* Action Buttons footer controls */}
      <div className="results-action-row animate-slide-up-2">
        <button onClick={onRestart} className="restart-btn glass-panel">
          <RotateCcw size={16} />
          <span>Restart Quiz</span>
        </button>
        <button onClick={onGoHome} className="gohome-btn">
          <Home size={16} />
          <span>Return Home</span>
        </button>
      </div>
    </div>
  );
}
