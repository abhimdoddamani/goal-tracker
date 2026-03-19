import React, { useState, useEffect } from 'react';
import { getRandomQuote } from '../utils/quotes';

export const MotivationalQuote: React.FC = () => {
  const [quote, setQuote] = useState(getRandomQuote());
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    // Change quote every 30 seconds
    const interval = setInterval(() => {
      setIsVisible(false);
      setTimeout(() => {
        setQuote(getRandomQuote());
        setIsVisible(true);
      }, 300);
    }, 30000);

    return () => clearInterval(interval);
  }, []);

  const handleNewQuote = () => {
    setIsVisible(false);
    setTimeout(() => {
      setQuote(getRandomQuote());
      setIsVisible(true);
    }, 300);
  };

  return (
    <div className="card p-6 mb-6 bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20 border-blue-200 dark:border-blue-800">
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <div className="flex items-center mb-2">
            <span className="text-2xl mr-2">💫</span>
            <h3 className="text-sm font-semibold text-blue-800 dark:text-blue-200 uppercase tracking-wide">
              Daily Motivation
            </h3>
          </div>
          <blockquote 
            className={`text-gray-700 dark:text-gray-300 italic transition-all duration-300 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-2'
            }`}
          >
            "{quote}"
          </blockquote>
          <div className="mt-3 text-xs text-blue-600 dark:text-blue-400">
            New quote every 30 seconds
          </div>
        </div>
        
        <button
          onClick={handleNewQuote}
          className="ml-4 p-2 rounded-lg bg-white dark:bg-gray-800 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors border border-blue-200 dark:border-blue-700"
          title="Get new quote"
        >
          <svg className="w-4 h-4 text-blue-600 dark:text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
          </svg>
        </button>
      </div>
    </div>
  );
};
