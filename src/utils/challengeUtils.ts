import { Challenge, DayRecord, ChallengeStats } from '../types';

export const createChallenge = (
  title: string,
  type: 'build-habit' | 'break-habit',
  duration: number
): Challenge => {
  const startDate = new Date().toISOString().split('T')[0];
  const days: DayRecord[] = Array.from({ length: duration }, (_, i) => ({
    date: new Date(Date.now() + i * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
    completed: false,
    note: '',
  }));

  return {
    id: Date.now().toString(),
    title,
    type,
    duration,
    startDate,
    days,
    isActive: true,
  };
};

export const updateDayRecord = (
  challenge: Challenge,
  dayIndex: number,
  completed: boolean,
  note?: string
): Challenge => {
  const updatedDays = [...challenge.days];
  updatedDays[dayIndex] = {
    ...updatedDays[dayIndex],
    completed,
    note: note || updatedDays[dayIndex].note,
  };

  const updatedChallenge = {
    ...challenge,
    days: updatedDays,
  };

  // Check if challenge is completed
  const allDaysCompleted = updatedDays.every(day => day.completed);
  if (allDaysCompleted && updatedChallenge.isActive) {
    updatedChallenge.isActive = false;
    updatedChallenge.completedAt = new Date().toISOString();
  }

  return updatedChallenge;
};

export const calculateStats = (challenge: Challenge): ChallengeStats => {
  const totalDays = challenge.days.length;
  const completedDays = challenge.days.filter(day => day.completed).length;
  const failedDays = challenge.days.filter(day => !day.completed && day.date <= new Date().toISOString().split('T')[0]).length;
  
  // Calculate current streak
  let currentStreak = 0;
  for (let i = challenge.days.length - 1; i >= 0; i--) {
    if (challenge.days[i].completed) {
      currentStreak++;
    } else if (challenge.days[i].date <= new Date().toISOString().split('T')[0]) {
      break;
    }
  }

  // Calculate longest streak
  let longestStreak = 0;
  let tempStreak = 0;
  for (const day of challenge.days) {
    if (day.completed) {
      tempStreak++;
      longestStreak = Math.max(longestStreak, tempStreak);
    } else {
      tempStreak = 0;
    }
  }

  const completionRate = totalDays > 0 ? (completedDays / totalDays) * 100 : 0;

  return {
    totalDays,
    completedDays,
    failedDays,
    currentStreak,
    longestStreak,
    completionRate,
  };
};

export const isChallengeActive = (challenge: Challenge): boolean => {
  if (!challenge.isActive) return false;
  
  const today = new Date().toISOString().split('T')[0];
  const endDate = new Date(Date.now() + (challenge.duration - 1) * 24 * 60 * 60 * 1000).toISOString().split('T')[0];
  
  return today <= endDate;
};

export const getTodayIndex = (challenge: Challenge): number => {
  const today = new Date().toISOString().split('T')[0];
  return challenge.days.findIndex(day => day.date === today);
};
