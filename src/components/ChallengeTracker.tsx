import React, { useState } from 'react';
import { Challenge, DayRecord } from '../types';
import { updateDayRecord, calculateStats, getTodayIndex } from '../utils/challengeUtils';

// Import confetti dynamically to avoid SSR issues
const loadConfetti = () => import('canvas-confetti');

interface ChallengeTrackerProps {
  challenge: Challenge;
  onUpdate: (challenge: Challenge) => void;
}

export const ChallengeTracker: React.FC<ChallengeTrackerProps> = ({ challenge, onUpdate }) => {
  const [editingNote, setEditingNote] = useState<string | null>(null);
  const [noteText, setNoteText] = useState('');
  const stats = calculateStats(challenge);
  const todayIndex = getTodayIndex(challenge);

  const handleDayToggle = (dayIndex: number) => {
    const day = challenge.days[dayIndex];
    const isCompleted = day.completed;
    const updatedChallenge = updateDayRecord(challenge, dayIndex, !isCompleted, day.note);
    
    // Check if challenge is completed and trigger confetti
    if (!isCompleted && updatedChallenge.days.every(d => d.completed)) {
      triggerConfetti();
    }
    
    onUpdate(updatedChallenge);
  };

  const handleNoteUpdate = (dayIndex: number) => {
    const updatedChallenge = updateDayRecord(challenge, dayIndex, challenge.days[dayIndex].completed, noteText);
    onUpdate(updatedChallenge);
    setEditingNote(null);
    setNoteText('');
  };

  const triggerConfetti = async () => {
    try {
      const confetti = await loadConfetti();
      confetti.default({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 },
        colors: ['#10b981', '#3b82f6', '#8b5cf6', '#f59e0b', '#ef4444'],
      });
    } catch (error) {
      console.log('Confetti not available');
    }
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    const today = new Date();
    const isToday = dateString === today.toISOString().split('T')[0];
    const isPast = date < today;
    const isFuture = date > today;

    const dayName = date.toLocaleDateString('en-US', { weekday: 'short' });
    const dayNumber = date.getDate();
    const month = date.toLocaleDateString('en-US', { month: 'short' });

    return { dayName, dayNumber, month, isToday, isPast, isFuture };
  };

  const getDayStatus = (day: DayRecord) => {
    if (day.completed) return 'completed';
    const today = new Date().toISOString().split('T')[0];
    if (day.date < today) return 'failed';
    return 'pending';
  };

  return (
    <div className="card p-6 mb-6 animate-fade-in">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-xl font-bold text-gray-900 dark:text-gray-100 mb-2">
            {challenge.title}
          </h3>
          <div className="flex items-center space-x-4 text-sm text-gray-600 dark:text-gray-400">
            <span className="flex items-center">
              {challenge.type === 'build-habit' ? '📈' : '🚫'}
              <span className="ml-1 capitalize">{challenge.type.replace('-', ' ')}</span>
            </span>
            <span>{challenge.duration} days</span>
            {stats.currentStreak > 0 && (
              <span className="flex items-center text-orange-600 dark:text-orange-400 font-semibold">
                🔥 {stats.currentStreak} day streak
              </span>
            )}
          </div>
        </div>
        
        <div className="text-right">
          <div className="text-2xl font-bold text-blue-600 dark:text-blue-400">
            {Math.round(stats.completionRate)}%
          </div>
          <div className="text-xs text-gray-600 dark:text-gray-400">Complete</div>
        </div>
      </div>

      {/* Progress Bar */}
      <div className="mb-6">
        <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-3 overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-blue-500 to-green-500 transition-all duration-500 ease-out"
            style={{ width: `${stats.completionRate}%` }}
          />
        </div>
        <div className="flex justify-between text-xs text-gray-600 dark:text-gray-400 mt-2">
          <span>{stats.completedDays} completed</span>
          <span>{challenge.duration - stats.completedDays} remaining</span>
        </div>
      </div>

      {/* Days Grid */}
      <div className="grid grid-cols-5 gap-2 mb-4">
        {challenge.days.map((day, index) => {
          const { dayName, dayNumber, month, isToday, isPast, isFuture } = formatDate(day.date);
          const status = getDayStatus(day);
          
          return (
            <div
              key={day.date}
              className={`relative p-3 rounded-lg border-2 transition-all duration-200 ${
                isToday
                  ? 'border-blue-500 bg-blue-50 dark:bg-blue-900/20'
                  : status === 'completed'
                  ? 'border-green-500 bg-green-50 dark:bg-green-900/20'
                  : status === 'failed'
                  ? 'border-red-500 bg-red-50 dark:bg-red-900/20'
                  : 'border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800'
              } ${!isFuture ? 'cursor-pointer hover:shadow-md' : 'opacity-50 cursor-not-allowed'}`}
              onClick={() => !isFuture && handleDayToggle(index)}
            >
              {isToday && (
                <div className="absolute -top-1 -right-1 w-3 h-3 bg-blue-500 rounded-full animate-pulse" />
              )}
              
              <div className="text-center">
                <div className="text-xs font-medium text-gray-600 dark:text-gray-400">
                  {dayName}
                </div>
                <div className="text-lg font-bold text-gray-900 dark:text-gray-100">
                  {dayNumber}
                </div>
                <div className="text-xs text-gray-600 dark:text-gray-400">
                  {month}
                </div>
                <div className="mt-1">
                  {status === 'completed' && <span className="text-green-600 dark:text-green-400">✓</span>}
                  {status === 'failed' && <span className="text-red-600 dark:text-red-400">✗</span>}
                  {status === 'pending' && !isFuture && <span className="text-gray-400">○</span>}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Notes Section */}
      <div className="border-t border-gray-200 dark:border-gray-700 pt-4">
        <h4 className="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-3">Daily Notes</h4>
        <div className="space-y-2 max-h-32 overflow-y-auto">
          {challenge.days
            .filter(day => day.note || day.completed || day.date <= new Date().toISOString().split('T')[0])
            .map((day) => {
              const { dayName, dayNumber } = formatDate(day.date);
              const actualIndex = challenge.days.findIndex(d => d.date === day.date);
              
              return (
                <div key={day.date} className="flex items-start space-x-3 p-2 bg-gray-50 dark:bg-gray-700/50 rounded-lg">
                  <div className="flex-shrink-0 w-16 text-xs text-gray-600 dark:text-gray-400">
                    {dayName} {dayNumber}
                  </div>
                  <div className="flex-1">
                    {editingNote === actualIndex.toString() ? (
                      <div className="flex space-x-2">
                        <input
                          type="text"
                          value={noteText}
                          onChange={(e) => setNoteText(e.target.value)}
                          onBlur={() => handleNoteUpdate(actualIndex)}
                          onKeyPress={(e) => e.key === 'Enter' && handleNoteUpdate(actualIndex)}
                          className="flex-1 px-2 py-1 text-sm border border-gray-300 dark:border-gray-600 rounded bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100"
                          autoFocus
                        />
                      </div>
                    ) : (
                      <div
                        className="text-sm text-gray-700 dark:text-gray-300 cursor-pointer hover:text-blue-600 dark:hover:text-blue-400"
                        onClick={() => {
                          setEditingNote(actualIndex.toString());
                          setNoteText(day.note || '');
                        }}
                      >
                        {day.note || (
                          <span className="text-gray-400 dark:text-gray-500 italic">Click to add note...</span>
                        )}
                      </div>
                    )}
                  </div>
                  <div className="flex-shrink-0">
                    {day.completed && <span className="text-green-600 dark:text-green-400">✓</span>}
                    {!day.completed && day.date <= new Date().toISOString().split('T')[0] && (
                      <span className="text-red-600 dark:text-red-400">✗</span>
                    )}
                  </div>
                </div>
              );
            })}
        </div>
      </div>

      {!challenge.isActive && (
        <div className="mt-4 p-3 bg-green-100 dark:bg-green-900/20 border border-green-300 dark:border-green-700 rounded-lg">
          <div className="flex items-center text-green-800 dark:text-green-200">
            <span className="text-2xl mr-2">🎉</span>
            <div>
              <div className="font-semibold">Challenge Completed!</div>
              <div className="text-sm">Great job! You've successfully completed this challenge.</div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
