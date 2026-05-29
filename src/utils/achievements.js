export const ALL_ACHIEVEMENTS = [
  { id: 'first_quiz', emoji: '🎮', title: 'First Steps', description: 'Complete your first quiz', xpReward: 50, check: (s) => s.completedQuizzes >= 1, target: 1 },
  { id: 'quiz_5', emoji: '🎯', title: 'Getting Warmed Up', description: 'Complete 5 quizzes', xpReward: 100, check: (s) => s.completedQuizzes >= 5, target: 5 },
  { id: 'quiz_10', emoji: '🏅', title: 'Quiz Veteran', description: 'Complete 10 quizzes', xpReward: 200, check: (s) => s.completedQuizzes >= 10, target: 10 },
  { id: 'quiz_25', emoji: '🏆', title: 'Quiz Champion', description: 'Complete 25 quizzes', xpReward: 500, check: (s) => s.completedQuizzes >= 25, target: 25 },
  { id: 'quiz_50', emoji: '👑', title: 'Quiz Legend', description: 'Complete 50 quizzes', xpReward: 1000, check: (s) => s.completedQuizzes >= 50, target: 50 },
  { id: 'xp_500', emoji: '💰', title: 'XP Collector', description: 'Earn 500 XP', xpReward: 75, check: (s) => s.totalXP >= 500, target: 500 },
  { id: 'xp_2000', emoji: '💎', title: 'XP Hunter', description: 'Earn 2000 XP', xpReward: 150, check: (s) => s.totalXP >= 2000, target: 2000 },
  { id: 'xp_5000', emoji: '🌟', title: 'XP Master', description: 'Earn 5000 XP', xpReward: 300, check: (s) => s.totalXP >= 5000, target: 5000 },
  { id: 'xp_10000', emoji: '⭐', title: 'XP Overlord', description: 'Earn 10000 XP', xpReward: 600, check: (s) => s.totalXP >= 10000, target: 10000 },
  { id: 'streak_3', emoji: '🔥', title: 'On Fire', description: 'Get a 3-answer streak', xpReward: 60, check: (s) => s.bestStreak >= 3, target: 3 },
  { id: 'streak_5', emoji: '⚡', title: 'Streak Master', description: 'Get a 5-answer streak', xpReward: 120, check: (s) => s.bestStreak >= 5, target: 5 },
  { id: 'streak_10', emoji: '🌪️', title: 'Unstoppable', description: 'Get a 10-answer streak', xpReward: 250, check: (s) => s.bestStreak >= 10, target: 10 },
  { id: 'correct_25', emoji: '✅', title: 'Sharp Mind', description: '25 correct answers', xpReward: 80, check: (s) => s.totalCorrect >= 25, target: 25 },
  { id: 'correct_100', emoji: '🧠', title: 'Brain Power', description: '100 correct answers', xpReward: 200, check: (s) => s.totalCorrect >= 100, target: 100 },
  { id: 'correct_500', emoji: '🎓', title: 'Genius', description: '500 correct answers', xpReward: 500, check: (s) => s.totalCorrect >= 500, target: 500 },
];

export function checkAchievements(stats) {
  return ALL_ACHIEVEMENTS.filter(a => a.check(stats));
}

export function getProgress(achievement, stats) {
  let current = 0;
  if (achievement.id.startsWith('quiz_') || achievement.id === 'first_quiz') {
    current = stats.completedQuizzes;
  } else if (achievement.id.startsWith('xp_')) {
    current = stats.totalXP;
  } else if (achievement.id.startsWith('streak_')) {
    current = stats.bestStreak;
  } else if (achievement.id.startsWith('correct_')) {
    current = stats.totalCorrect;
  }
  return Math.min(1, current / achievement.target);
}
