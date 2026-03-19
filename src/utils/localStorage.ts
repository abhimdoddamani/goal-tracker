import { Challenge, AppState } from '../types';

const STORAGE_KEYS = {
  CHALLENGES: 'focus-tracker-challenges',
  DARK_MODE: 'focus-tracker-dark-mode',
} as const;

export const localStorageUtils = {
  saveChallenges: (challenges: Challenge[]): void => {
    try {
      localStorage.setItem(STORAGE_KEYS.CHALLENGES, JSON.stringify(challenges));
    } catch (error) {
      console.error('Failed to save challenges:', error);
    }
  },

  loadChallenges: (): Challenge[] => {
    try {
      const stored = localStorage.getItem(STORAGE_KEYS.CHALLENGES);
      return stored ? JSON.parse(stored) : [];
    } catch (error) {
      console.error('Failed to load challenges:', error);
      return [];
    }
  },

  saveDarkMode: (darkMode: boolean): void => {
    try {
      localStorage.setItem(STORAGE_KEYS.DARK_MODE, JSON.stringify(darkMode));
    } catch (error) {
      console.error('Failed to save dark mode preference:', error);
    }
  },

  loadDarkMode: (): boolean => {
    try {
      const stored = localStorage.getItem(STORAGE_KEYS.DARK_MODE);
      return stored ? JSON.parse(stored) : false;
    } catch (error) {
      console.error('Failed to load dark mode preference:', error);
      return false;
    }
  },

  clearAll: (): void => {
    try {
      Object.values(STORAGE_KEYS).forEach(key => {
        localStorage.removeItem(key);
      });
    } catch (error) {
      console.error('Failed to clear storage:', error);
    }
  },
};
