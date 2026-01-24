
import React, { useState, useEffect, useCallback } from 'react';
import Home from './components/Home';
import Reader from './components/Reader';
import SettingsView from './components/Settings';
import { ViewState, Settings, WordData } from './types';
import { DEFAULT_SETTINGS, SAMPLE_TEXT } from './constants';
import { processTextIntoWords } from './utils';

const App: React.FC = () => {
  const [view, setView] = useState<ViewState>('home');
  const [previousView, setPreviousView] = useState<ViewState | null>(null);
  const [settings, setSettings] = useState<Settings>(() => {
    const saved = localStorage.getItem('rsvp_settings');
    return saved ? JSON.parse(saved) : DEFAULT_SETTINGS;
  });
  const [text, setText] = useState(SAMPLE_TEXT);
  const [words, setWords] = useState<WordData[]>([]);

  const [speed, setSpeed] = useState(() => {
    const saved = localStorage.getItem('rsvp_speed');
    return saved ? parseInt(saved, 10) : 300;
  });

  // Save settings and speed
  useEffect(() => {
    localStorage.setItem('rsvp_settings', JSON.stringify(settings));
  }, [settings]);

  useEffect(() => {
    localStorage.setItem('rsvp_speed', speed.toString());
  }, [speed]);

  // Handle theme
  useEffect(() => {
    const root = window.document.documentElement;
    const isDark = 
      settings.theme === 'dark' || 
      (settings.theme === 'system' && window.matchMedia('(prefers-color-scheme: dark)').matches);
    
    if (isDark) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [settings.theme]);

  const startReading = useCallback((inputText: string) => {
    setText(inputText);
    setWords(processTextIntoWords(inputText, settings.smartPacing, settings.speedVariability));
    setView('reader');
  }, [settings.smartPacing, settings.speedVariability]);

  const navigateToSettings = () => {
    setPreviousView(view);
    setView('settings');
  };

  const navigateBackFromSettings = () => {
    if (previousView) {
      setView(previousView);
      setPreviousView(null);
    } else {
      setView('home');
    }
  };

  return (
    <div className="min-h-screen bg-white dark:bg-black text-slate-900 dark:text-slate-100 transition-colors duration-300 overflow-hidden font-sans">
      {view === 'home' && (
        <Home 
          initialText={text} 
          onStart={startReading} 
          onOpenSettings={navigateToSettings} 
        />
      )}
      
      {view === 'reader' && (
        <Reader 
          words={words} 
          speed={speed} 
          setSpeed={setSpeed}
          settings={settings}
          onClose={() => setView('home')}
          updateSettings={(s) => setSettings(s)}
          onOpenSettings={navigateToSettings}
        />
      )}

      {view === 'settings' && (
        <SettingsView 
          settings={settings} 
          onUpdate={setSettings} 
          onBack={navigateBackFromSettings} 
        />
      )}
    </div>
  );
};

export default App;
