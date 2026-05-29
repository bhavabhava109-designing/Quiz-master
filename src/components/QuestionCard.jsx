
import { HelpCircle, CheckCircle2, XCircle, ChevronRight, Sparkles } from 'lucide-react';

export default function QuestionCard({
  question,
  totalQuestions,
  currentIndex,
  selectedOptionIndex,
  onSelectOption,
  onNextQuestion,
  isAnswered
}) {
  const progressPercent = ((currentIndex + 1) / totalQuestions) * 100;

  return (
    <div className="question-card-wrapper animate-slide-up">
      {/* Quiz Progress Tracker */}
      <div className="progress-tracker">
        <div className="progress-text-row">
          <span className="current-q-index-lbl">
            Question <span className="current-bold">{currentIndex + 1}</span> of {totalQuestions}
          </span>
          <span className="category-badge">Technology</span>
        </div>
        <div className="custom-progress-bar">
          <div 
            className="progress-fill" 
            style={{ width: `${progressPercent}%` }}
          ></div>
        </div>
      </div>

      {/* Main Question Display */}
      <div className="main-question-card glass-panel">
        <div className="card-decoration-glow"></div>
        <div className="question-header-row">
          <div className="question-circle-ic">
            <HelpCircle size={20} className="q-icon" />
          </div>
          <h3 className="question-heading">{question.question}</h3>
        </div>
      </div>

      {/* Options Selection List (mapped via array.map) */}
      <div className="options-selection-grid">
        {question.options.map((option, idx) => {
          const isSelected = selectedOptionIndex === idx;
          const isCorrect = idx === question.correctAnswerIndex;
          
          let highlightClass = '';
          if (isAnswered) {
            if (isCorrect) {
              highlightClass = 'correct-opt';
            } else if (isSelected) {
              highlightClass = 'incorrect-opt';
            } else {
              highlightClass = 'fade-opt';
            }
          }

          return (
            <button
              key={idx}
              onClick={() => onSelectOption(idx)}
              disabled={isAnswered}
              className={`option-selection-btn glass-panel ${highlightClass} ${isSelected ? 'active-selection' : ''}`}
              style={{ '--option-order': idx }}
            >
              <div className="option-inner-layout">
                <div className="option-circle-indicator">
                  {isAnswered ? (
                    isCorrect ? (
                      <CheckCircle2 size={16} className="success-icon-fill" />
                    ) : isSelected ? (
                      <XCircle size={16} className="fail-icon-fill" />
                    ) : (
                      <span className="opt-letter">{String.fromCharCode(65 + idx)}</span>
                    )
                  ) : (
                    <span className="opt-letter">{String.fromCharCode(65 + idx)}</span>
                  )}
                </div>
                <span className="option-desc-text">{option}</span>
              </div>
            </button>
          );
        })}
      </div>

      {/* Immediate Explanation Card & Action Trigger */}
      {isAnswered && (
        <div className="explanation-bubble-card glass-panel animate-fade-in">
          <div className="explanation-status-banner">
            {selectedOptionIndex === question.correctAnswerIndex ? (
              <div className="eval-status-msg correct">
                <Sparkles size={16} />
                <span>Splendid! Correct Answer.</span>
              </div>
            ) : (
              <div className="eval-status-msg incorrect">
                <XCircle size={16} />
                <span>Incorrect Selection.</span>
              </div>
            )}
          </div>
          <p className="explanation-paragraph-text">
            <strong>Key Insight:</strong> {question.explanation}
          </p>

          <button onClick={onNextQuestion} className="next-action-btn">
            <span>{currentIndex + 1 === totalQuestions ? 'See Results' : 'Next Question'}</span>
            <ChevronRight size={18} />
          </button>
        </div>
      )}
    </div>
  );
}
