import React from 'react';
import { Challenge } from '../types';
import { calculateStats } from '../utils/challengeUtils';

interface AnalyticsProps {
  challenges: Challenge[];
}

export const Analytics: React.FC<AnalyticsProps> = ({ challenges }) => {
  // Calculate overall statistics
  const totalChallenges = challenges.length;
  const completedChallenges = challenges.filter(c => !c.isActive).length;
  const activeChallenges = challenges.filter(c => c.isActive).length;
  
  // Calculate overall days
  let totalDays = 0;
  let totalCompletedDays = 0;
  let totalFailedDays = 0;
  let longestStreak = 0;
  
  challenges.forEach(challenge => {
    const stats = calculateStats(challenge);
    totalDays += stats.totalDays;
    totalCompletedDays += stats.completedDays;
    totalFailedDays += stats.failedDays;
    longestStreak = Math.max(longestStreak, stats.longestStreak);
  });
  
  const overallCompletionRate = totalDays > 0 ? (totalCompletedDays / totalDays) * 100 : 0;
  
  // Calculate success rate for completed challenges
  const successRate = completedChallenges > 0 ? (completedChallenges / totalChallenges) * 100 : 0;
  
  // Get current active streaks
  const currentStreaks = challenges
    .filter(c => c.isActive)
    .map(c => calculateStats(c).currentStreak)
    .filter(streak => streak > 0);
  
  const maxCurrentStreak = currentStreaks.length > 0 ? Math.max(...currentStreaks) : 0;

  const StatCard: React.FC<{
    title: string;
    value: string | number;
    subtitle?: string;
    icon: string;
    color: string;
  }> = ({ title, value, subtitle, icon, color }) => (
    <div className={`card p-4 border-l-4 ${color}`}>
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm font-medium text-gray-600 dark:text-gray-400">{title}</p>
          <p className="text-2xl font-bold text-gray-900 dark:text-gray-100">{value}</p>
          {subtitle && (
            <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">{subtitle}</p>
          )}
        </div>
        <div className="text-3xl">{icon}</div>
      </div>
    </div>
  );

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-6">
          Analytics & Insights
        </h2>
        
        {/* Overview Stats */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
          <StatCard
            title="Total Challenges"
            value={totalChallenges}
            icon="🎯"
            color="border-blue-500"
          />
          <StatCard
            title="Success Rate"
            value={`${Math.round(successRate)}%`}
            subtitle={`${completedChallenges} of ${totalChallenges} completed`}
            icon="🏆"
            color="border-green-500"
          />
          <StatCard
            title="Overall Progress"
            value={`${Math.round(overallCompletionRate)}%`}
            subtitle={`${totalCompletedDays} of ${totalDays} days`}
            icon="📈"
            color="border-purple-500"
          />
          <StatCard
            title="Longest Streak"
            value={`${longestStreak} days`}
            subtitle="Personal best"
            icon="🔥"
            color="border-orange-500"
          />
        </div>

        {/* Detailed Stats */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Challenge Breakdown */}
          <div className="card p-6">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-4">
              Challenge Breakdown
            </h3>
            <div className="space-y-4">
              <div>
                <div className="flex justify-between items-center mb-2">
                  <span className="text-sm text-gray-600 dark:text-gray-400">Active</span>
                  <span className="font-semibold text-blue-600 dark:text-blue-400">
                    {activeChallenges}
                  </span>
                </div>
                <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                  <div
                    className="bg-blue-500 h-2 rounded-full transition-all duration-500"
                    style={{ 
                      width: `${totalChallenges > 0 ? (activeChallenges / totalChallenges) * 100 : 0}%` 
                    }}
                  />
                </div>
              </div>
              
              <div>
                <div className="flex justify-between items-center mb-2">
                  <span className="text-sm text-gray-600 dark:text-gray-400">Completed</span>
                  <span className="font-semibold text-green-600 dark:text-green-400">
                    {completedChallenges}
                  </span>
                </div>
                <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                  <div
                    className="bg-green-500 h-2 rounded-full transition-all duration-500"
                    style={{ 
                      width: `${totalChallenges > 0 ? (completedChallenges / totalChallenges) * 100 : 0}%` 
                    }}
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Day Performance */}
          <div className="card p-6">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-4">
              Day Performance
            </h3>
            <div className="space-y-4">
              <div className="flex items-center justify-between p-3 bg-green-50 dark:bg-green-900/20 rounded-lg">
                <div className="flex items-center">
                  <span className="text-2xl mr-3">✅</span>
                  <div>
                    <p className="font-semibold text-green-800 dark:text-green-200">
                      Completed Days
                    </p>
                    <p className="text-sm text-green-600 dark:text-green-400">
                      Successful days
                    </p>
                  </div>
                </div>
                <span className="text-2xl font-bold text-green-800 dark:text-green-200">
                  {totalCompletedDays}
                </span>
              </div>
              
              <div className="flex items-center justify-between p-3 bg-red-50 dark:bg-red-900/20 rounded-lg">
                <div className="flex items-center">
                  <span className="text-2xl mr-3">❌</span>
                  <div>
                    <p className="font-semibold text-red-800 dark:text-red-200">
                      Failed Days
                    </p>
                    <p className="text-sm text-red-600 dark:text-red-400">
                      Missed opportunities
                    </p>
                  </div>
                </div>
                <span className="text-2xl font-bold text-red-800 dark:text-red-200">
                  {totalFailedDays}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Current Streaks */}
        {currentStreaks.length > 0 && (
          <div className="card p-6">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-4">
              Current Active Streaks
            </h3>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-3xl font-bold text-orange-600 dark:text-orange-400">
                  🔥 {maxCurrentStreak} days
                </p>
                <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                  Your longest current streak
                </p>
              </div>
              <div className="text-right">
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  {currentStreaks.length} active challenge{currentStreaks.length !== 1 ? 's' : ''} with streaks
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Empty State */}
        {totalChallenges === 0 && (
          <div className="card p-8 text-center">
            <div className="text-6xl mb-4">📊</div>
            <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-2">
              No Data Yet
            </h3>
            <p className="text-gray-600 dark:text-gray-400">
              Start creating challenges to see your analytics here!
            </p>
          </div>
        )}
      </div>
    </div>
  );
};
