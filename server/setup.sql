-- QuizMaster MySQL Schema (Hybrid Mode)
-- MySQL handles: Users, Scores, Authentication
-- MongoDB handles: Quizzes, Categories, Analytics

CREATE DATABASE IF NOT EXISTS quizmaster
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

USE quizmaster;

-- ============================================================
-- Users table (Auth + Profile)
-- ============================================================
CREATE TABLE IF NOT EXISTS users (
  id            INT AUTO_INCREMENT PRIMARY KEY,
  username      VARCHAR(100)  NOT NULL,
  email         VARCHAR(255)  NOT NULL UNIQUE,
  password_hash VARCHAR(255)  NOT NULL,
  avatar_json   TEXT          DEFAULT NULL,
  xp_total      INT           DEFAULT 0,
  best_streak   INT           DEFAULT 0,
  quizzes_done  INT           DEFAULT 0,
  role          ENUM('user','admin') DEFAULT 'user',
  created_at    TIMESTAMP     DEFAULT CURRENT_TIMESTAMP,
  updated_at    TIMESTAMP     DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  INDEX idx_users_email (email),
  INDEX idx_users_username (username)
) ENGINE=InnoDB;

-- ============================================================
-- Scores table (quiz_id references MongoDB ObjectId as string)
-- ============================================================
CREATE TABLE IF NOT EXISTS scores (
  id           INT AUTO_INCREMENT PRIMARY KEY,
  user_id      INT           NOT NULL,
  quiz_id      VARCHAR(255)  NOT NULL,
  score        INT           NOT NULL DEFAULT 0,
  total_questions INT        DEFAULT 0,
  correct_answers INT        DEFAULT 0,
  accuracy     DECIMAL(5,2)  DEFAULT 0.00,
  best_streak  INT           DEFAULT 0,
  time_taken   INT           DEFAULT 0,
  completed_at TIMESTAMP     DEFAULT CURRENT_TIMESTAMP,
  INDEX idx_scores_user (user_id),
  INDEX idx_scores_quiz (quiz_id),
  INDEX idx_scores_score (score DESC),
  INDEX idx_scores_completed (completed_at DESC),
  CONSTRAINT fk_scores_user
    FOREIGN KEY (user_id) REFERENCES users(id)
    ON DELETE CASCADE
) ENGINE=InnoDB;

-- ============================================================
-- Sessions table (for multiplayer tracking)
-- ============================================================
CREATE TABLE IF NOT EXISTS game_sessions (
  id           INT AUTO_INCREMENT PRIMARY KEY,
  room_code    VARCHAR(20)   NOT NULL UNIQUE,
  host_user_id INT           NOT NULL,
  quiz_id      VARCHAR(255)  NOT NULL,
  status       ENUM('waiting','playing','finished') DEFAULT 'waiting',
  max_players  INT           DEFAULT 4,
  created_at   TIMESTAMP     DEFAULT CURRENT_TIMESTAMP,
  finished_at  TIMESTAMP     NULL DEFAULT NULL,
  INDEX idx_sessions_room (room_code),
  INDEX idx_sessions_status (status),
  CONSTRAINT fk_sessions_host
    FOREIGN KEY (host_user_id) REFERENCES users(id)
    ON DELETE CASCADE
) ENGINE=InnoDB;
