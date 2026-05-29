import React, { createContext, useContext, useState, useEffect, useRef, useCallback } from 'react';
import { defaultQuizzes } from '../data/defaultQuizzes';
import { playCorrectSound, playWrongSound, playWinSound, playTickSound, getSoundEnabled, setSoundEnabled } from '../utils/audio';

const QuizContext = createContext();

/* ──────────────────────────────────────────
   REWARD DEFINITIONS  (surprise gifts)
────────────────────────────────────────── */
const ALL_REWARDS = [
  {
    id: 'xp_bomb',
    emoji: '💣',
    title: 'XP Bomb!',
    description: 'Massive XP explosion for your incredible answers!',
    xp: 250,
    color: '#f59e0b',
    trigger: 'streak_3',
  },
  {
    id: 'mystery_box',
    emoji: '🎁',
    title: 'Mystery Box!',
    description: 'A surprise gift for reaching the halfway point!',
    xp: 175,
    color: '#ec4899',
    trigger: 'halfway',
  },
  {
    id: 'diamond_gem',
    emoji: '💎',
    title: 'Diamond Gem!',
    description: 'Comeback champion! You bounced back after a wrong answer!',
    xp: 200,
    color: '#06b6d4',
    trigger: 'comeback',
  },
  {
    id: 'lightning',
    emoji: '⚡',
    title: 'Speed Demon!',
    description: 'Blazing fast! You answered in under 4 seconds!',
    xp: 120,
    color: '#6366f1',
    trigger: 'speed',
  },
  {
    id: 'crown',
    emoji: '👑',
    title: 'Royal Streak!',
    description: 'Five correct in a row — absolute domination!',
    xp: 400,
    color: '#f59e0b',
    trigger: 'streak_5',
  },
  {
    id: 'fire',
    emoji: '🔥',
    title: 'On Fire!',
    description: 'Three perfect answers! You are unstoppable!',
    xp: 150,
    color: '#f43f5e',
    trigger: 'streak_3_alt',
  },
  {
    id: 'star',
    emoji: '⭐',
    title: 'Star Player!',
    description: 'Reached question 10 — you are a dedicated champion!',
    xp: 220,
    color: '#06b6d4',
    trigger: 'q10',
  },
  {
    id: 'shield',
    emoji: '🛡️',
    title: 'Perfect Shield!',
    description: 'First half completed without a single wrong answer!',
    xp: 300,
    color: '#10b981',
    trigger: 'perfect_half',
  },
];

/* ──────────────────────────────────────────
   SCORING CONSTANTS
────────────────────────────────────────── */
const BASE_CORRECT_XP   = 100;
const WRONG_PENALTY     = 30;   // deducted on wrong answer
const TIMEOUT_PENALTY   = 15;   // deducted on timeout

export const QuizProvider = ({ children }) => {
  // ─── Navigation ───────────────────────────────────────────────────────────
  const [gameState, setGameState] = useState('DASHBOARD');

  // ─── Sound & Theme ────────────────────────────────────────────────────────
  const [soundOn, setSoundOn] = useState(() => {
    const saved = localStorage.getItem('qm_sound_enabled');
    if (saved !== null) {
      const v = saved === 'true';
      setSoundEnabled(v);
      return v;
    }
    return true;
  });

  const [theme, setTheme] = useState(() =>
    localStorage.getItem('qm_theme') ?? 'light'
  );

  // ─── Quizzes ──────────────────────────────────────────────────────────────
  const [customQuizzes, setCustomQuizzes] = useState(() => {
    const saved = localStorage.getItem('qm_custom_quizzes');
    return saved ? JSON.parse(saved) : [];
  });
  const [quizzes, setQuizzes] = useState([...defaultQuizzes, ...customQuizzes]);

  // ─── Stats (persisted) ────────────────────────────────────────────────────
  const [stats, setStats] = useState(() => {
    const saved = localStorage.getItem('qm_stats');
    return saved
      ? JSON.parse(saved)
      : { totalXP: 0, completedQuizzes: 0, bestStreak: 0, totalCorrect: 0, history: [] };
  });

  // ─── Gameplay session ─────────────────────────────────────────────────────
  const [currentQuiz,           setCurrentQuiz]           = useState(null);
  const [currentQuestionIndex,  setCurrentQuestionIndex]  = useState(0);
  const [selectedAnswers,       setSelectedAnswers]       = useState([]);
  const [streak,                setStreak]                = useState(0);
  const [highStreak,            setHighStreak]            = useState(0);
  const [score,                 setScore]                 = useState(0);
  const [isAnswered,            setIsAnswered]            = useState(false);
  const [showExplanation,       setShowExplanation]       = useState(false);
  const [timer,                 setTimer]                 = useState(15);
  const [quizStartTime,         setQuizStartTime]         = useState(null);
  const [lastScoreDelta,        setLastScoreDelta]        = useState(null);
  const [wrongCountInRow,       setWrongCountInRow]       = useState(0);

  // ─── Reward system ────────────────────────────────────────────────────────
  const [pendingReward,  setPendingReward]  = useState(null);
  const [claimedRewards, setClaimedRewards] = useState([]);
  const [rewardQueue,    setRewardQueue]    = useState([]);
  const [triggeredRewardIds, setTriggeredRewardIds] = useState(new Set());

  // ─── Battle Mode ──────────────────────────────────────────────────────────
  const [battleQuiz,            setBattleQuiz]            = useState(null);
  const [battlePlayers,         setBattlePlayers]         = useState([]);
  const [battleScores,          setBattleScores]          = useState([]);
  const [battleAnswered,        setBattleAnswered]        = useState(false);
  const [currentBattleQuestion, setCurrentBattleQuestion] = useState(0);
  const [battleTimer,           setBattleTimer]           = useState(15);
  const [battleState,           setBattleStateData]       = useState(null);
  const battleTimerRef = useRef(null);

  const timerRef = useRef(null);

  // ─── Sync effects ─────────────────────────────────────────────────────────
  useEffect(() => {
    setQuizzes([...defaultQuizzes, ...customQuizzes]);
    localStorage.setItem('qm_custom_quizzes', JSON.stringify(customQuizzes));
  }, [customQuizzes]);

  useEffect(() => {
    localStorage.setItem('qm_stats', JSON.stringify(stats));
  }, [stats]);

  useEffect(() => {
    document.body.classList.remove('dark-theme', 'light-theme');
    if (theme === 'dark') document.body.classList.add('dark-theme');
    localStorage.setItem('qm_theme', theme);
  }, [theme]);

  // Process reward queue — show one at a time
  useEffect(() => {
    if (!pendingReward && rewardQueue.length > 0) {
      const [next, ...rest] = rewardQueue;
      setPendingReward(next);
      setRewardQueue(rest);
    }
  }, [pendingReward, rewardQueue]);

  // ─── Helpers ──────────────────────────────────────────────────────────────
  const toggleSound = () => {
    const next = !soundOn;
    setSoundOn(next);
    setSoundEnabled(next);
    localStorage.setItem('qm_sound_enabled', String(next));
  };

  const toggleTheme = () => setTheme(p => (p === 'dark' ? 'light' : 'dark'));

  const queueReward = useCallback((rewardId) => {
    const reward = ALL_REWARDS.find(r => r.id === rewardId);
    if (!reward) return;
    setTriggeredRewardIds(prev => {
      if (prev.has(rewardId)) return prev;          // already triggered this session
      const next = new Set(prev);
      next.add(rewardId);
      setRewardQueue(q => [...q, reward]);
      return next;
    });
  }, []);

  const claimReward = useCallback((reward) => {
    setScore(prev => prev + reward.xp);
    setClaimedRewards(prev => [...prev, reward]);
    setPendingReward(null);
  }, []);

  // ─── Timer ────────────────────────────────────────────────────────────────
  useEffect(() => {
    if (gameState === 'GAMEPLAY' && currentQuiz && !isAnswered) {
      timerRef.current = setInterval(() => {
        setTimer(prev => {
          if (prev <= 1) {
            clearInterval(timerRef.current);
            handleTimeout();
            return 0;
          }
          if (prev <= 6) playTickSound(prev <= 3);
          return prev - 1;
        });
      }, 1000);
    }
    return () => { if (timerRef.current) clearInterval(timerRef.current); };
  }, [gameState, currentQuiz, currentQuestionIndex, isAnswered]);

  const handleTimeout = () => {
    setIsAnswered(true);
    setStreak(0);
    playWrongSound();
    setSelectedAnswers(prev => { const a = [...prev]; a[currentQuestionIndex] = null; return a; });
    // Penalty for timeout
    setScore(prev => Math.max(0, prev - TIMEOUT_PENALTY));
    setLastScoreDelta({ value: -TIMEOUT_PENALTY, type: 'negative' });
    setShowExplanation(true);
  };

  // ─── Start quiz ───────────────────────────────────────────────────────────
  const selectQuiz = (quizId) => {
    const quiz = quizzes.find(q => q.id === quizId);
    if (!quiz) return;
    setCurrentQuiz(quiz);
    setCurrentQuestionIndex(0);
    setSelectedAnswers(new Array(quiz.questions.length).fill(null));
    setStreak(0);
    setHighStreak(0);
    setScore(0);
    setIsAnswered(false);
    setShowExplanation(false);
    setTimer(quiz.timePerQuestion || 15);
    setQuizStartTime(Date.now());
    setLastScoreDelta(null);
    setClaimedRewards([]);
    setTriggeredRewardIds(new Set());
    setRewardQueue([]);
    setPendingReward(null);
    setWrongCountInRow(0);
    setGameState('GAMEPLAY');
  };

  // ─── Answer selection ─────────────────────────────────────────────────────
  const selectOption = (optionIndex) => {
    if (isAnswered) return;
    if (timerRef.current) clearInterval(timerRef.current);

    setIsAnswered(true);
    const question = currentQuiz.questions[currentQuestionIndex];
    const isCorrect = optionIndex === question.answerIndex;

    const newAnswers = [...selectedAnswers];
    newAnswers[currentQuestionIndex] = optionIndex;
    setSelectedAnswers(newAnswers);

    const totalQs = currentQuiz.questions.length;
    const halfwayIndex = Math.floor(totalQs / 2);

    if (isCorrect) {
      playCorrectSound();
      const newStreak = streak + 1;
      const newHighStreak = Math.max(highStreak, newStreak);
      setStreak(newStreak);
      setHighStreak(newHighStreak);
      setWrongCountInRow(0);

      // Scoring: base + speed bonus + streak multiplier
      const timeLimit = currentQuiz.timePerQuestion || 15;
      const speedBonus  = Math.floor((timer / timeLimit) * 60);
      const streakMult  = 1 + newStreak * 0.1;
      const earned      = Math.round((BASE_CORRECT_XP + speedBonus) * streakMult);

      setScore(prev => prev + earned);
      setLastScoreDelta({ value: earned, type: 'positive' });

      // ── Reward triggers ──
      // Speed demon: answered within first 4 seconds of countdown
      if (timer >= (timeLimit - 4)) queueReward('lightning');

      // Streak rewards
      if (newStreak === 3) queueReward('xp_bomb');
      if (newStreak === 3) queueReward('fire');
      if (newStreak === 5) queueReward('crown');

      // Halfway milestone (check after this answer)
      const answeredCount = currentQuestionIndex + 1;
      if (answeredCount === halfwayIndex) queueReward('mystery_box');

      // Q10 milestone
      if (currentQuestionIndex === 9) queueReward('star');

      // Perfect first half
      if (answeredCount === halfwayIndex) {
        const prevCorrect = newAnswers
          .slice(0, halfwayIndex)
          .filter((a, i) => a === currentQuiz.questions[i].answerIndex).length;
        if (prevCorrect === halfwayIndex - 1) queueReward('shield'); // all correct so far
      }

      // Comeback: correct after 2+ wrong
      if (wrongCountInRow >= 2) queueReward('diamond_gem');

    } else {
      playWrongSound();
      setStreak(0);
      setWrongCountInRow(prev => prev + 1);

      // Negative marking
      const penalty = WRONG_PENALTY;
      setScore(prev => Math.max(0, prev - penalty));
      setLastScoreDelta({ value: -penalty, type: 'negative' });
    }

    setShowExplanation(true);
  };

  // ─── Next question ────────────────────────────────────────────────────────
  const nextQuestion = () => {
    setLastScoreDelta(null);
    if (currentQuestionIndex + 1 < currentQuiz.questions.length) {
      setCurrentQuestionIndex(prev => prev + 1);
      setIsAnswered(false);
      setShowExplanation(false);
      setTimer(currentQuiz.timePerQuestion || 15);
    } else {
      finishQuiz();
    }
  };

  // ─── Finish quiz ──────────────────────────────────────────────────────────
  const finishQuiz = () => {
    if (timerRef.current) clearInterval(timerRef.current);
    const totalQs    = currentQuiz.questions.length;
    const correct    = selectedAnswers.filter((a, i) => a === currentQuiz.questions[i].answerIndex).length;
    const accuracy   = Math.round((correct / totalQs) * 100);
    const timeTaken  = Math.round((Date.now() - quizStartTime) / 1000);
    const finalXP    = score + 200; // completion bonus

    playWinSound();

    setStats(prev => {
      const newHistory = [
        {
          quizId: currentQuiz.id,
          quizTitle: currentQuiz.title,
          score,
          maxScore: totalQs * 200,
          correctAnswers: correct,
          totalQuestions: totalQs,
          accuracy,
          timeTaken,
          date: new Date().toLocaleDateString(),
        },
        ...prev.history,
      ].slice(0, 30);

      return {
        totalXP:          prev.totalXP + finalXP,
        completedQuizzes: prev.completedQuizzes + 1,
        bestStreak:       Math.max(prev.bestStreak, highStreak),
        totalCorrect:     prev.totalCorrect + correct,
        history:          newHistory,
      };
    });

    setGameState('ANALYTICS');
  };

  // ─── Exit / reset ─────────────────────────────────────────────────────────
  const exitQuiz = () => {
    if (timerRef.current) clearInterval(timerRef.current);
    setCurrentQuiz(null);
    setPendingReward(null);
    setRewardQueue([]);
    setGameState('DASHBOARD');
  };

  const saveCustomQuiz = (newQuiz) => {
    const formatted = {
      ...newQuiz,
      id: 'custom-' + Date.now(),
      category: newQuiz.category || 'Custom',
      difficulty: newQuiz.difficulty || 'Intermediate',
      icon: 'UserCheck',
      timePerQuestion: Number(newQuiz.timePerQuestion) || 15,
    };
    setCustomQuizzes(prev => [...prev, formatted]);
    setGameState('DASHBOARD');
  };

  const resetStats = () => {
    setStats({ totalXP: 0, completedQuizzes: 0, bestStreak: 0, totalCorrect: 0, history: [] });
  };

  // ─── BATTLE MODE ──────────────────────────────────────────────────────────
  const startBattle = (quizId, players) => {
    const quiz = quizzes.find(q => q.id === quizId);
    if (!quiz) return;
    setBattleQuiz(quiz);
    setBattlePlayers(players);
    setBattleScores(new Array(players.length).fill(0));
    setCurrentBattleQuestion(0);
    setBattleAnswered(false);
    setBattleTimer(quiz.timePerQuestion || 15);
    setBattleStateData({ currentTurn: 0, answers: {} });
    setGameState('BATTLE_PLAY');
  };

  // Battle timer
  useEffect(() => {
    if (gameState !== 'BATTLE_PLAY' || !battleQuiz || battleAnswered) return;
    battleTimerRef.current = setInterval(() => {
      setBattleTimer(prev => {
        if (prev <= 1) {
          clearInterval(battleTimerRef.current);
          setBattleAnswered(true);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => { if (battleTimerRef.current) clearInterval(battleTimerRef.current); };
  }, [gameState, battleQuiz, currentBattleQuestion, battleAnswered]);

  const battleSelectOption = (optionIndex) => {
    if (battleAnswered || !battleQuiz) return;
    if (battleTimerRef.current) clearInterval(battleTimerRef.current);
    setBattleAnswered(true);
    const question  = battleQuiz.questions[currentBattleQuestion];
    const isCorrect = optionIndex === question.answerIndex;
    const turn      = battleState?.currentTurn ?? 0;
    const playerIdx = turn % battlePlayers.length;

    setBattleStateData(prev => ({ ...prev, answers: { ...prev?.answers, [turn]: optionIndex } }));

    if (isCorrect) {
      const bonus = Math.floor((battleTimer / (battleQuiz.timePerQuestion || 15)) * 60);
      const earned = 100 + bonus;
      setBattleScores(prev => { const next = [...prev]; next[playerIdx] = (next[playerIdx] || 0) + earned; return next; });
    } else {
      setBattleScores(prev => { const next = [...prev]; next[playerIdx] = Math.max(0, (next[playerIdx] || 0) - 30); return next; });
    }
  };

  const battleNextQuestion = () => {
    const nextQ = currentBattleQuestion + 1;
    if (nextQ >= battleQuiz.questions.length) {
      setGameState('BATTLE_RESULT');
      return;
    }
    setCurrentBattleQuestion(nextQ);
    setBattleAnswered(false);
    setBattleTimer(battleQuiz.timePerQuestion || 15);
    setBattleStateData(prev => ({ ...prev, currentTurn: (prev.currentTurn ?? 0) + 1 }));
  };

  const exitBattle = () => {
    if (battleTimerRef.current) clearInterval(battleTimerRef.current);
    setBattleQuiz(null);
    setBattlePlayers([]);
    setBattleScores([]);
    setBattleStateData(null);
    setGameState('DASHBOARD');
  };

  // ─── Context value ────────────────────────────────────────────────────────
  return (
    <QuizContext.Provider
      value={{
        // Navigation
        gameState, setGameState,
        // Data
        quizzes, customQuizzes, stats,
        // Gameplay
        currentQuiz, currentQuestionIndex, selectedAnswers,
        streak, highStreak, score,
        isAnswered, showExplanation,
        timer, lastScoreDelta,
        // Sound & theme
        soundOn, toggleSound,
        theme, toggleTheme,
        // Rewards
        pendingReward, claimReward, claimedRewards,
        // Actions
        selectQuiz, selectOption, nextQuestion, exitQuiz,
        saveCustomQuiz, resetStats,
        WRONG_PENALTY,
        // Battle Mode
        battleQuiz, battlePlayers, battleScores,
        battleAnswered, currentBattleQuestion,
        battleTimer, battleState,
        startBattle, battleSelectOption, battleNextQuestion, exitBattle,
      }}
    >
      {children}
    </QuizContext.Provider>
  );
};

export const useQuiz = () => {
  const ctx = useContext(QuizContext);
  if (!ctx) throw new Error('useQuiz must be used inside QuizProvider');
  return ctx;
};
