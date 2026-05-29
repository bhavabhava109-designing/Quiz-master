import React from 'react';
import { Play, Sparkles, Terminal, BookOpen, Clock } from 'lucide-react';

export default function Home({ onStartQuiz }) {
  return (
    <div className="homepage-container animate-fade-in">
      {/* Welcome Showcase Banner */}
      <div className="home-hero-card glass-panel">
        <div className="hero-neon-bg-glow"></div>
        <div className="hero-icon-shell">
          <Terminal size={32} className="terminal-vfx-icon" />
        </div>
        <h1>Master the <span className="neon-text-gradient">React Ecosystem</span></h1>
        <p className="hero-desc-subtitle">
          Test your functional React knowledge! Tackle multiple-choice challenges, examine side-effects and states, earn XP, and prove your capabilities as a React Grandmaster developer.
        </p>

        <button onClick={onStartQuiz} className="start-game-btn">
          <span>Launch Quiz Arena</span>
          <Play size={16} fill="currentColor" />
        </button>
      </div>

      {/* Rules guidelines grid list */}
      <div className="rules-section animate-slide-up-1">
        <h3 className="rules-section-title">Arena Parameters</h3>
        <div className="rules-grid">
          <div className="rule-tile glass-panel">
            <div className="rule-ic-box violet-glow">
              <BookOpen size={16} />
            </div>
            <div className="rule-details">
              <h4>5 Multiple Choices</h4>
              <p>Tricky conceptual questions on core React topics.</p>
            </div>
          </div>

          <div className="rule-tile glass-panel">
            <div className="rule-ic-box green-glow">
              <Sparkles size={16} />
            </div>
            <div className="rule-details">
              <h4>Instant Feedback</h4>
              <p>Evaluates choices immediately and supplies detailed explanations.</p>
            </div>
          </div>

          <div className="rule-tile glass-panel">
            <div className="rule-ic-box amber-glow">
              <Clock size={16} />
            </div>
            <div className="rule-details">
              <h4>Score Tracking</h4>
              <p>Earn 100 XP base points per correct answer to build high score records.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
