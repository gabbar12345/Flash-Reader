import React, { useState } from 'react';
import { Settings as SettingsIcon, Play, Zap } from 'lucide-react';

interface HomeProps {
  initialText: string;
  onStart: (text: string) => void;
  onOpenSettings: () => void;
}

const Home: React.FC<HomeProps> = ({ initialText, onStart, onOpenSettings }) => {
  const [text, setText] = useState(initialText);

  return (
    <div className="max-w-3xl mx-auto px-6 py-12 flex flex-col h-screen">
      <header className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-extrabold tracking-tight flex items-center gap-2">
          <span>Flash</span>
          <Zap size={28} className="text-yellow-400" />
        </h1>
        <button 
          onClick={onOpenSettings}
          className="p-2 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
          aria-label="Settings"
        >
          <SettingsIcon size={24} />
        </button>
      </header>

      <main className="flex-1 flex flex-col gap-6">
        <div className="flex-1 relative group">
          <textarea
            className="w-full h-full p-6 text-lg bg-slate-50 dark:bg-slate-900 border-2 border-slate-200 dark:border-slate-800 rounded-2xl focus:border-blue-500 dark:focus:border-blue-400 outline-none transition-all resize-none shadow-sm"
            placeholder="Paste your text here to start reading..."
            value={text}
            onChange={(e) => setText(e.target.value)}
          />
          {text.length === 0 && (
            <div className="absolute inset-0 pointer-events-none flex items-center justify-center opacity-30 select-none">
              <p className="text-xl">Your text goes here</p>
            </div>
          )}
        </div>

        <button
          onClick={() => onStart(text)}
          disabled={text.trim().length === 0}
          className="w-full py-4 bg-slate-900 dark:bg-white text-white dark:text-black font-bold text-xl rounded-2xl flex items-center justify-center gap-2 hover:scale-[1.02] active:scale-95 transition-all shadow-lg disabled:opacity-50 disabled:pointer-events-none"
        >
          <Play fill="currentColor" size={24} />
          Start Reading
        </button>

        <p className="text-center text-slate-500 text-sm">
          Focus on the red character. Let the words flow through you.
        </p>
      </main>
    </div>
  );
};

export default Home;
