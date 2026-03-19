export interface DayRecord {
  date: string;
  completed: boolean;
  note?: string;
}

export interface Challenge {
  id: string;
  title: string;
  type: 'build-habit' | 'break-habit';
  duration: number;
  startDate: string;
  days: DayRecord[];
  isActive: boolean;
  completedAt?: string;
}

export interface ChallengeStats {
  totalDays: number;
  completedDays: number;
  failedDays: number;
  currentStreak: number;
  longestStreak: number;
  completionRate: number;
}

export interface AppState {
  challenges: Challenge[];
  darkMode: boolean;
}
