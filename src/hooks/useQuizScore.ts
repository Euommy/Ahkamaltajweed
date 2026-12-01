import { useState, useEffect } from 'react';

export interface QuizAttempt {
  date: string;
  difficulty: 'easy' | 'medium' | 'difficult';
  score: number;
  totalQuestions: number;
  correctAnswers: number[];
  wrongAnswers: { question: string; userAnswer: string; correctAnswer: string }[];
}

export interface DailyScore {
  date: string;
  easy: QuizAttempt | null;
  medium: QuizAttempt | null;
  difficult: QuizAttempt | null;
}

export function useQuizScore() {
  const [scores, setScores] = useState<DailyScore[]>(() => {
    const saved = localStorage.getItem('quizScores');
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem('quizScores', JSON.stringify(scores));
  }, [scores]);

  const getTodayKey = () => new Date().toISOString().split('T')[0];

  const recordAttempt = (attempt: QuizAttempt) => {
    const today = getTodayKey();
    setScores(prev => {
      const existingDayIndex = prev.findIndex(s => s.date === today);
      if (existingDayIndex !== -1) {
        const updated = [...prev];
        updated[existingDayIndex] = {
          ...updated[existingDayIndex],
          [attempt.difficulty]: attempt,
        };
        return updated;
      } else {
        return [...prev, {
          date: today,
          easy: attempt.difficulty === 'easy' ? attempt : null,
          medium: attempt.difficulty === 'medium' ? attempt : null,
          difficult: attempt.difficulty === 'difficult' ? attempt : null,
        }];
      }
    });
  };

  const getTodayScore = () => {
    const today = getTodayKey();
    return scores.find(s => s.date === today) || null;
  };

  const hasCompletedToday = (difficulty: 'easy' | 'medium' | 'difficult') => {
    const todayScore = getTodayScore();
    return todayScore?.[difficulty] !== null;
  };

  const getScoreHistory = (days: number = 7) => {
    return scores.slice(-days);
  };

  return { scores, recordAttempt, getTodayScore, hasCompletedToday, getScoreHistory };
}
