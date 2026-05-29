import React, { useState } from 'react';
import { questions } from '../data/questions';
import QuestionCard from '../components/QuestionCard';
import Result from '../components/Result';

export default function Quiz({ onGoHome }) {
  // Gameplay Hooks state parameters
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState(new Array(questions.length).fill(null));
  const [score, setScore] = useState(0);
  const [isAnswered, setIsAnswered] = useState(false);
  const [showResults, setShowResults] = useState(false);

  const currentQuestion = questions[currentIndex];

  // Option select logic
  const handleSelectOption = (optionIndex) => {
    if (isAnswered) return; // Prevent double clicks

    const updatedAnswers = [...selectedAnswers];
    updatedAnswers[currentIndex] = optionIndex;
    setSelectedAnswers(updatedAnswers);
    setIsAnswered(true);

    // Score calculation (+100 XP per correct selection)
    if (optionIndex === currentQuestion.correctAnswerIndex) {
      setScore((prev) => prev + 100);
    }
  };

  // Move to next question or show results
  const handleNextQuestion = () => {
    if (currentIndex + 1 < questions.length) {
      setCurrentIndex((prev) => prev + 1);
      setIsAnswered(false);
    } else {
      setShowResults(true);
    }
  };

  // Reset/Replay logic
  const handleRestart = () => {
    setCurrentIndex(0);
    setSelectedAnswers(new Array(questions.length).fill(null));
    setScore(0);
    setIsAnswered(false);
    setShowResults(false);
  };

  // Calculate total correct choices count
  const correctCount = selectedAnswers.filter(
    (ansIndex, qIndex) => ansIndex === questions[qIndex].correctAnswerIndex
  ).length;

  if (showResults) {
    return (
      <Result
        score={score}
        totalQuestions={questions.length}
        correctAnswers={correctCount}
        onRestart={handleRestart}
        onGoHome={onGoHome}
      />
    );
  }

  return (
    <div className="quiz-gameplay-page animate-fade-in">
      <QuestionCard
        question={currentQuestion}
        totalQuestions={questions.length}
        currentIndex={currentIndex}
        selectedOptionIndex={selectedAnswers[currentIndex]}
        onSelectOption={handleSelectOption}
        onNextQuestion={handleNextQuestion}
        isAnswered={isAnswered}
      />
    </div>
  );
}
