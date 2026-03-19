import React, { useState, useEffect } from 'react';
import { Challenge } from './types';
import { localStorageUtils } from './utils/localStorage';
import { Header } from './components/Header';
import { Dashboard } from './components/Dashboard';
import { ChallengeForm } from './components/ChallengeForm';
import { MotivationalQuote } from './components/MotivationalQuote';
import { Analytics } from './components/Analytics';

type TabType = 'dashboard' | 'analytics';

function App() {
  const [challenges, setChallenges] = useState<Challenge[]>([]);
  const [darkMode, setDarkMode] = useState(false);
  const [showChallengeForm, setShowChallengeForm] = useState(false);
  const [activeTab, setActiveTab] = useState<TabType>('dashboard');

  // Load data from localStorage on mount
  useEffect(() => {
    const savedChallenges = localStorageUtils.loadChallenges();
    const savedDarkMode = localStorageUtils.loadDarkMode();
    
    setChallenges(savedChallenges);
    setDarkMode(savedDarkMode);
  }, []);

  // Save challenges to localStorage whenever they change
  useEffect(() => {
    localStorageUtils.saveChallenges(challenges);
  }, [challenges]);

  // Save dark mode preference
  useEffect(() => {
    localStorageUtils.saveDarkMode(darkMode);
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  // Listen for custom events
  useEffect(() => {
    const handleOpenChallengeForm = () => setShowChallengeForm(true);
    
    window.addEventListener('open-challenge-form', handleOpenChallengeForm);
    
    return () => {
      window.removeEventListener('open-challenge-form', handleOpenChallengeForm);
    };
  }, []);

  const handleChallengeCreate = (challenge: Challenge) => {
    setChallenges(prev => [...prev, challenge]);
  };

  const handleChallengeUpdate = (updatedChallenge: Challenge) => {
    setChallenges(prev => 
      prev.map(challenge => 
        challenge.id === updatedChallenge.id ? updatedChallenge : challenge
      )
    );
  };

  const handleChallengeDelete = (challengeId: string) => {
    setChallenges(prev => prev.filter(challenge => challenge.id !== challengeId));
  };

  const toggleDarkMode = () => {
    setDarkMode(!darkMode);
  };

  return (
    <div className={`min-h-screen ${darkMode ? 'dark' : ''}`}>
      <div className="bg-gray-50 dark:bg-gray-900 min-h-screen">
        {/* Header */}
        <Header
          darkMode={darkMode}
          onToggleDarkMode={toggleDarkMode}
          onOpenChallengeForm={() => setShowChallengeForm(true)}
        />

        {/* Main Content */}
        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {/* Tab Navigation */}
          <div className="flex space-x-1 mb-8 bg-gray-100 dark:bg-gray-800 p-1 rounded-lg w-fit">
            <button
              onClick={() => setActiveTab('dashboard')}
              className={`px-4 py-2 rounded-md text-sm font-medium transition-all duration-200 ${
                activeTab === 'dashboard'
                  ? 'bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 shadow-sm'
                  : 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-100'
              }`}
            >
              📋 Dashboard
            </button>
            <button
              onClick={() => setActiveTab('analytics')}
              className={`px-4 py-2 rounded-md text-sm font-medium transition-all duration-200 ${
                activeTab === 'analytics'
                  ? 'bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 shadow-sm'
                  : 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-100'
              }`}
            >
              📊 Analytics
            </button>
          </div>

          {/* Motivational Quote */}
          <MotivationalQuote />

          {/* Tab Content */}
          {activeTab === 'dashboard' ? (
            <Dashboard
              challenges={challenges}
              onUpdateChallenge={handleChallengeUpdate}
              onDeleteChallenge={handleChallengeDelete}
            />
          ) : (
            <Analytics challenges={challenges} />
          )}
        </main>

        {/* Challenge Form Modal */}
        {showChallengeForm && (
          <ChallengeForm
            onChallengeCreate={handleChallengeCreate}
            onClose={() => setShowChallengeForm(false)}
          />
        )}
      </div>
    </div>
  );
}

export default App;
