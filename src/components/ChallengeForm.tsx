import React, { useState } from 'react';
import { createChallenge } from '../utils/challengeUtils';
import { Challenge } from '../types';

interface ChallengeFormProps {
  onChallengeCreate: (challenge: Challenge) => void;
  onClose: () => void;
}

export const ChallengeForm: React.FC<ChallengeFormProps> = ({ onChallengeCreate, onClose }) => {
  const [title, setTitle] = useState('');
  const [type, setType] = useState<'build-habit' | 'break-habit'>('build-habit');
  const [duration, setDuration] = useState(5);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!title.trim()) {
      return;
    }

    const newChallenge = createChallenge(title.trim(), type, duration);
    onChallengeCreate(newChallenge);
    onClose();
    
    // Reset form
    setTitle('');
    setType('build-habit');
    setDuration(5);
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4 animate-fade-in">
      <div className="card w-full max-w-md animate-slide-up">
        <div className="p-6">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100">
              Create New Challenge
            </h2>
            <button
              onClick={onClose}
              className="text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200 transition-colors"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Challenge Title
              </label>
              <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="e.g., No Instagram for 5 days"
                className="input"
                autoFocus
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Challenge Type
              </label>
              <div className="grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => setType('build-habit')}
                  className={`p-3 rounded-lg border-2 transition-all ${
                    type === 'build-habit'
                      ? 'border-blue-500 bg-blue-50 dark:bg-blue-900/20 text-blue-700 dark:text-blue-300'
                      : 'border-gray-300 dark:border-gray-600 hover:border-gray-400 dark:hover:border-gray-500'
                  }`}
                >
                  <div className="text-lg mb-1">📈</div>
                  <div className="font-medium">Build Habit</div>
                  <div className="text-xs text-gray-600 dark:text-gray-400">Create positive routines</div>
                </button>
                
                <button
                  type="button"
                  onClick={() => setType('break-habit')}
                  className={`p-3 rounded-lg border-2 transition-all ${
                    type === 'break-habit'
                      ? 'border-red-500 bg-red-50 dark:bg-red-900/20 text-red-700 dark:text-red-300'
                      : 'border-gray-300 dark:border-gray-600 hover:border-gray-400 dark:hover:border-gray-500'
                  }`}
                >
                  <div className="text-lg mb-1">🚫</div>
                  <div className="font-medium">Break Habit</div>
                  <div className="text-xs text-gray-600 dark:text-gray-400">Overcome negative patterns</div>
                </button>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Duration (days)
              </label>
              <div className="flex items-center space-x-3">
                <input
                  type="range"
                  min="1"
                  max="30"
                  value={duration}
                  onChange={(e) => setDuration(Number(e.target.value))}
                  className="flex-1"
                />
                <div className="w-16 text-center font-semibold text-gray-900 dark:text-gray-100">
                  {duration}
                </div>
              </div>
              <div className="text-xs text-gray-600 dark:text-gray-400 mt-1">
                {duration === 1 ? '1 day' : `${duration} days`}
              </div>
            </div>

            <div className="flex space-x-3 pt-4">
              <button
                type="submit"
                className="btn btn-primary flex-1"
              >
                Create Challenge
              </button>
              <button
                type="button"
                onClick={onClose}
                className="btn btn-secondary flex-1"
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};
