import React from 'react';
import { Challenge } from '../types';
import { calculateStats, isChallengeActive } from '../utils/challengeUtils';
import { ChallengeTracker } from './ChallengeTracker';

interface DashboardProps {
  challenges: Challenge[];
  onUpdateChallenge: (challenge: Challenge) => void;
  onDeleteChallenge: (challengeId: string) => void;
}

export const Dashboard: React.FC<DashboardProps> = ({ 
  challenges, 
  onUpdateChallenge, 
  onDeleteChallenge 
}) => {
  const activeChallenges = challenges.filter(isChallengeActive);
  const completedChallenges = challenges.filter(c => !c.isActive);

  const handleDelete = (challengeId: string, e: React.MouseEvent) => {
    e.stopPropagation();
    if (window.confirm('Are you sure you want to delete this challenge?')) {
      onDeleteChallenge(challengeId);
    }
  };

  const ChallengeCard: React.FC<{ challenge: Challenge }> = ({ challenge }) => {
    const stats = calculateStats(challenge);
    const isActive = isChallengeActive(challenge);
    
    return (
      <div className="card p-4 hover:shadow-xl transition-all duration-300 animate-fade-in">
        <div className="flex justify-between items-start mb-3">
          <div className="flex-1">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-1">
              {challenge.title}
            </h3>
            <div className="flex items-center space-x-3 text-sm text-gray-600 dark:text-gray-400">
              <span className="flex items-center">
                {challenge.type === 'build-habit' ? '📈' : '🚫'}
                <span className="ml-1 capitalize">{challenge.type.replace('-', ' ')}</span>
              </span>
              <span>{challenge.duration} days</span>
              {stats.currentStreak > 0 && (
                <span className="flex items-center text-orange-600 dark:text-orange-400 font-semibold">
                  🔥 {stats.currentStreak}
                </span>
              )}
            </div>
          </div>
          
          <button
            onClick={(e) => handleDelete(challenge.id, e)}
            className="text-gray-400 hover:text-red-600 dark:hover:text-red-400 transition-colors p-1"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
            </svg>
          </button>
        </div>

        {/* Progress Bar */}
        <div className="mb-3">
          <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2 overflow-hidden">
            <div
              className={`h-full transition-all duration-500 ease-out ${
                isActive 
                  ? 'bg-gradient-to-r from-blue-500 to-green-500' 
                  : 'bg-gradient-to-r from-gray-400 to-gray-500'
              }`}
              style={{ width: `${stats.completionRate}%` }}
            />
          </div>
          <div className="flex justify-between text-xs text-gray-600 dark:text-gray-400 mt-1">
            <span>{stats.completedDays}/{stats.totalDays} days</span>
            <span>{Math.round(stats.completionRate)}%</span>
          </div>
        </div>

        {/* Status Badge */}
        <div className="flex items-center justify-between">
          <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
            isActive
              ? 'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-300'
              : 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-300'
          }`}>
            {isActive ? 'Active' : 'Completed'}
          </span>
          
          {challenge.completedAt && (
            <span className="text-xs text-gray-500 dark:text-gray-400">
              Completed {new Date(challenge.completedAt).toLocaleDateString()}
            </span>
          )}
        </div>
      </div>
    );
  };

  return (
    <div className="space-y-8">
      {/* Active Challenges */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100">
            Active Challenges
          </h2>
          <span className="bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-300 px-3 py-1 rounded-full text-sm font-medium">
            {activeChallenges.length} {activeChallenges.length === 1 ? 'challenge' : 'challenges'}
          </span>
        </div>
        
        {activeChallenges.length === 0 ? (
          <div className="card p-8 text-center">
            <div className="text-6xl mb-4">🎯</div>
            <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-2">
              No active challenges
            </h3>
            <p className="text-gray-600 dark:text-gray-400 mb-4">
              Start building better habits or breaking bad ones today!
            </p>
            <button
              onClick={() => window.dispatchEvent(new CustomEvent('open-challenge-form'))}
              className="btn btn-primary"
            >
              Create Your First Challenge
            </button>
          </div>
        ) : (
          <div className="space-y-4">
            {activeChallenges.map(challenge => (
              <ChallengeTracker
                key={challenge.id}
                challenge={challenge}
                onUpdate={onUpdateChallenge}
              />
            ))}
          </div>
        )}
      </div>

      {/* Completed Challenges */}
      {completedChallenges.length > 0 && (
        <div>
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100">
              Completed Challenges
            </h2>
            <span className="bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-300 px-3 py-1 rounded-full text-sm font-medium">
              {completedChallenges.length} {completedChallenges.length === 1 ? 'victory' : 'victories'}
            </span>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {completedChallenges.map(challenge => (
              <ChallengeCard key={challenge.id} challenge={challenge} />
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
