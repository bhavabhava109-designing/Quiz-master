import React, { useState } from 'react';
import { QuizProvider, useQuiz } from './context/QuizContext';
import { AuthProvider, useAuth } from './context/AuthContext';
import Dashboard       from './components/Dashboard';
import GamePlay        from './components/GamePlay';
import Analytics       from './components/Analytics';
import Creator         from './components/Creator';
import RewardModal     from './components/RewardModal';
import BattleLobby     from './components/BattleLobby';
import BattlePlay      from './components/BattlePlay';
import BattleResult    from './components/BattleResult';
import QuizBrowser     from './components/QuizBrowser';
import Leaderboard     from './components/Leaderboard';
import Achievements    from './components/Achievements';
import DailyChallenge  from './components/DailyChallenge';
import CreatorDashboard from './components/CreatorDashboard';
import AuthModal       from './components/AuthModal';
import './index.css';

function MainContent() {
  const { gameState, setGameState, pendingReward, claimReward, theme } = useQuiz();
  const [showAuth, setShowAuth] = useState(false);

  return (
    <div className={`min-h-screen ${theme === 'light' ? 'light-theme' : ''}`}>
      {/* Reward Modal — floats on top of any screen */}
      {pendingReward && <RewardModal reward={pendingReward} onClaim={claimReward} />}

      {/* Auth Modal */}
      {showAuth && <AuthModal onClose={() => setShowAuth(false)} />}

      <main className="min-h-screen">
        {gameState === 'DASHBOARD'          && <Dashboard onShowAuth={() => setShowAuth(true)} />}
        {gameState === 'GAMEPLAY'           && <GamePlay />}
        {gameState === 'ANALYTICS'          && <Analytics />}
        {gameState === 'CREATOR'            && <Creator />}
        {gameState === 'BATTLE_LOBBY'       && <BattleLobby />}
        {gameState === 'BATTLE_PLAY'        && <BattlePlay />}
        {gameState === 'BATTLE_RESULT'      && <BattleResult />}
        {gameState === 'QUIZ_BROWSER'       && <QuizBrowser />}
        {gameState === 'LEADERBOARD'        && <Leaderboard />}
        {gameState === 'ACHIEVEMENTS'       && <Achievements />}
        {gameState === 'DAILY_CHALLENGE'    && <DailyChallenge />}
        {gameState === 'CREATOR_DASHBOARD'  && <CreatorDashboard />}
      </main>
    </div>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <QuizProvider>
        <MainContent />
      </QuizProvider>
    </AuthProvider>
  );
}
