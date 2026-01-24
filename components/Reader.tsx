import React, { useState, useEffect, useRef, useCallback, useMemo } from 'react';
import { X, Type, Minus, Plus, Play, Pause, Settings as SettingsIcon } from 'lucide-react';
import { WordData, Settings } from '../types';
import { SPEED_STEP, MIN_SPEED, MAX_SPEED } from '../constants';
import { findLastSentenceStartIndex } from '../utils';

interface ReaderProps {
  words: WordData[];
  speed: number;
  setSpeed: (speed: number) => void;
  settings: Settings;
  onClose: () => void;
  updateSettings: (s: Settings) => void;
  onOpenSettings: () => void;
}

const Reader: React.FC<ReaderProps> = ({ words, speed, setSpeed, settings, onClose, updateSettings, onOpenSettings }) => {
  const [index, setIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [showControls, setShowControls] = useState(false);
  const timerRef = useRef<number | null>(null);
  const lastUpdateRef = useRef<number>(0);
  
  const stateRef = useRef({ index, speed, isPaused });

  useEffect(() => {
    stateRef.current = { index, speed, isPaused };
  }, [index, speed, isPaused]);

  const tick = useCallback((timestamp: number) => {
    if (!lastUpdateRef.current) lastUpdateRef.current = timestamp;
    
    const { index: currentIndex, speed: currentSpeed, isPaused: currentPaused } = stateRef.current;
    
    if (!currentPaused) {
      const currentWord = words[currentIndex];
      const baseDelay = 60000 / currentSpeed;
      const actualDelay = baseDelay * (currentWord?.delayMultiplier || 1);
      
      const elapsed = timestamp - lastUpdateRef.current;
      
      if (elapsed >= actualDelay) {
        if (currentIndex < words.length - 1) {
          setIndex(currentIndex + 1);
          lastUpdateRef.current = timestamp;
        } else {
          setIsPaused(true);
          setShowControls(true);
        }
      }
    } else {
      lastUpdateRef.current = timestamp;
    }
    
    timerRef.current = requestAnimationFrame(tick);
  }, [words]);

  useEffect(() => {
    timerRef.current = requestAnimationFrame(tick);
    return () => {
      if (timerRef.current) cancelAnimationFrame(timerRef.current);
    };
  }, [tick]);

  const togglePause = useCallback(() => {
    const nextPaused = !isPaused;
    
    if (nextPaused) {
      let rewindIndex = index;
      if (settings.rewindOnPause === '5') {
        rewindIndex = Math.max(0, index - 5);
      } else if (settings.rewindOnPause === '10') {
        rewindIndex = Math.max(0, index - 10);
      } else if (settings.rewindOnPause === 'sentence') {
        rewindIndex = findLastSentenceStartIndex(words, index);
      }
      setIndex(rewindIndex);
    }
    
    setIsPaused(nextPaused);
    setShowControls(nextPaused);
  }, [isPaused, index, settings.rewindOnPause, words]);

  const handleAdjustSpeed = (delta: number) => {
    const newSpeed = Math.min(MAX_SPEED, Math.max(MIN_SPEED, speed + delta));
    setSpeed(newSpeed);
  };

  const currentWord = words[index] || { left: '', anchor: '', right: '' };

  const progressPercent = (index / (words.length - 1)) * 100;
  const currentTime = useMemo(() => {
    const totalSeconds = (words.length / speed) * 60;
    const currentSeconds = (index / speed) * 60;
    
    const formatTime = (s: number) => {
      const mins = Math.floor(s / 60);
      const secs = Math.floor(s % 60);
      return `${mins}:${secs.toString().padStart(2, '0')}`;
    };
    
    return `${formatTime(currentSeconds)} / ${formatTime(totalSeconds)}`;
  }, [index, words.length, speed]);

  const adjustFontSize = (delta: number) => {
    updateSettings({ ...settings, fontSize: Math.max(16, Math.min(160, settings.fontSize + delta)) });
  };

  return (
    <div 
      className={`fixed inset-0 flex flex-col items-center justify-center unselectable transition-colors duration-500 overflow-hidden ${
        settings.theme === 'dark' || (settings.theme === 'system' && window.matchMedia('(prefers-color-scheme: dark)').matches)
          ? 'bg-black text-white'
          : 'bg-white text-black'
      }`}
      onClick={togglePause}
    >
      {/* RSVP Display Area */}
      <div className="relative w-full flex items-center justify-center flex-1 overflow-hidden">
        {/* Optional Guide Lines */}
        {settings.showGuides && (
          <div className="absolute inset-0 pointer-events-none flex items-center justify-center" style={{ marginRight: '120px' }}>
            <div className="relative" style={{ marginLeft: `${settings.guideOffset || 0}px` }}>
               <div className="absolute w-40 h-[1px] bg-slate-300 dark:bg-slate-700 -translate-y-[2em] -translate-x-1/2 left-1/2 opacity-30"></div>
               <div className="absolute w-40 h-[1px] bg-slate-300 dark:bg-slate-700 translate-y-[2em] -translate-x-1/2 left-1/2 opacity-30"></div>
            </div>
          </div>
        )}

        <div 
          className="relative font-bold tracking-tight whitespace-pre flex items-center justify-center"
          style={{ 
            fontSize: `${settings.fontSize}px`,
            marginLeft: `${settings.guideOffset || 0}px`,
            marginRight: '120px'
          }}
        >
          <div className="relative flex items-center justify-center">
            {/* Anchor Character */}
            <span style={{ color: settings.anchorColor }} className="z-10">
              {currentWord.anchor}
            </span>
            
            {/* Left Part */}
            <span 
              className="absolute right-full select-none pr-[0.05em] text-right"
              style={{ color: settings.fontColor, fontKerning: 'normal' }}
            >
              {currentWord.left}
            </span>
            
            {/* Right Part */}
            <span 
              className="absolute left-full select-none pl-[0.05em] text-left"
              style={{ color: settings.fontColor, fontKerning: 'normal' }}
            >
              {currentWord.right}
            </span>
          </div>
        </div>
      </div>

      {/* Header Overlay */}
      <div 
        className={`absolute top-0 left-0 right-0 p-6 flex justify-between items-center transition-all duration-300 z-20 ${showControls ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-4 pointer-events-none'}`}
        onClick={(e) => e.stopPropagation()}
      >
        <button onClick={onClose} className="p-3 rounded-full bg-slate-100/80 dark:bg-slate-800/80 backdrop-blur-md shadow-sm active:scale-95 transition-transform" aria-label="Close">
          <X size={24} />
        </button>

        <div className="flex gap-2">
          <button 
            onClick={onOpenSettings} 
            className="p-3 rounded-full bg-slate-100/80 dark:bg-slate-800/80 backdrop-blur-md shadow-sm active:scale-95 transition-transform"
            aria-label="Settings"
          >
            <SettingsIcon size={24} />
          </button>
          
          <div className="flex bg-slate-100/80 dark:bg-slate-800/80 backdrop-blur-md rounded-full shadow-sm overflow-hidden p-1">
            <button 
              onClick={() => adjustFontSize(-4)} 
              className="p-2 rounded-full hover:bg-black/5 dark:hover:bg-white/10 active:scale-90 transition-transform flex items-center justify-center"
              aria-label="Decrease font size"
            >
              <div className="relative">
                <Type size={18} className="opacity-50" />
                <Minus size={10} className="absolute -top-1 -right-1" strokeWidth={3} />
              </div>
            </button>
            <button 
              onClick={() => adjustFontSize(4)} 
              className="p-2 rounded-full hover:bg-black/5 dark:hover:bg-white/10 active:scale-90 transition-transform flex items-center justify-center"
              aria-label="Increase font size"
            >
              <div className="relative">
                <Type size={22} />
                <Plus size={10} className="absolute -top-1 -right-1" strokeWidth={3} />
              </div>
            </button>
          </div>
        </div>
      </div>

      {/* Footer Controls Overlay */}
      <div 
        className={`absolute bottom-0 left-0 right-0 p-8 flex flex-col gap-8 transition-all duration-300 z-20 bg-gradient-to-t from-black/5 dark:from-white/5 to-transparent ${showControls ? 'translate-y-0 opacity-100 pointer-events-auto' : 'translate-y-12 opacity-0 pointer-events-none'}`}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex flex-col gap-2">
          <input 
            type="range" 
            min="0" 
            max={words.length - 1} 
            value={index} 
            onChange={(e) => setIndex(parseInt(e.target.value, 10))}
            className="w-full h-1.5 bg-slate-200 dark:bg-slate-800 rounded-lg appearance-none cursor-pointer accent-blue-500"
          />
          <div className="flex justify-between text-[10px] font-bold tracking-tighter uppercase opacity-50">
            <span>{currentTime}</span>
            <span>{Math.round(progressPercent)}% Complete</span>
          </div>
        </div>

        <div className="flex flex-col items-center gap-4">
          <div className="flex items-center gap-10">
            <button 
              onClick={() => handleAdjustSpeed(-SPEED_STEP)}
              className="p-4 rounded-2xl bg-slate-100 dark:bg-slate-800 hover:scale-110 active:scale-90 transition-transform shadow-sm"
            >
              <Minus size={24} />
            </button>
            <div className="text-center min-w-[140px]">
              <span className="text-5xl font-black tabular-nums tracking-tighter block">{speed}</span>
              <span className="text-[10px] uppercase tracking-[0.2em] font-black opacity-40">Words Per Minute</span>
            </div>
            <button 
              onClick={() => handleAdjustSpeed(SPEED_STEP)}
              className="p-4 rounded-2xl bg-slate-100 dark:bg-slate-800 hover:scale-110 active:scale-90 transition-transform shadow-sm"
            >
              <Plus size={24} />
            </button>
          </div>

          <button 
            onClick={togglePause}
            className="mt-4 w-24 h-24 rounded-full bg-slate-900 dark:bg-white text-white dark:text-black flex items-center justify-center hover:scale-105 active:scale-95 transition-all shadow-2xl"
          >
            {isPaused ? <Play fill="currentColor" size={40} className="ml-1" /> : <Pause fill="currentColor" size={40} />}
          </button>
        </div>
      </div>
    </div>
  );
};

export default Reader;
