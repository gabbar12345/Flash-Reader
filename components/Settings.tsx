
import React from 'react';
import { ArrowLeft, Check, HelpCircle } from 'lucide-react';
import { Settings, Theme } from '../types';

interface SettingsProps {
  settings: Settings;
  onUpdate: (settings: Settings) => void;
  onBack: () => void;
}

const SettingsView: React.FC<SettingsProps> = ({ settings, onUpdate, onBack }) => {
  const updateSetting = <K extends keyof Settings>(key: K, value: Settings[K]) => {
    onUpdate({ ...settings, [key]: value });
  };

  const anchorColors = ['#FF0000', '#007AFF', '#FFD60A', '#34C759', '#AF52DE'];
  const fontColors = ['#000000', '#4A4A4A', '#808080', '#D1D1D1', '#FFFFFF'];

  return (
    <div className="max-w-xl mx-auto px-6 py-12 h-screen overflow-y-auto">
      <header className="flex items-center gap-4 mb-10">
        <button onClick={onBack} className="p-2 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-full transition-colors">
          <ArrowLeft size={24} />
        </button>
        <h1 className="text-2xl font-bold">Settings</h1>
      </header>

      <div className="space-y-10 pb-20">
        {/* Appearance */}
        <section>
          <h2 className="text-xs font-bold uppercase tracking-widest text-slate-400 mb-4 px-2">Appearance</h2>
          <div className="bg-slate-50 dark:bg-slate-900 rounded-3xl overflow-hidden divide-y divide-slate-200 dark:divide-slate-800">
            <div className="p-5 flex justify-between items-center">
              <span>Theme</span>
              <div className="flex bg-slate-200 dark:bg-slate-800 rounded-xl p-1">
                {(['light', 'dark', 'system'] as Theme[]).map((t) => (
                  <button
                    key={t}
                    onClick={() => updateSetting('theme', t)}
                    className={`px-4 py-1.5 rounded-lg text-sm font-medium transition-all ${
                      settings.theme === t 
                        ? 'bg-white dark:bg-slate-700 shadow-sm' 
                        : 'opacity-50'
                    }`}
                  >
                    {t.charAt(0).toUpperCase() + t.slice(1)}
                  </button>
                ))}
              </div>
            </div>

            <div className="p-5 flex justify-between items-center">
              <span>Anchor Color</span>
              <div className="flex gap-2">
                {anchorColors.map((color) => (
                  <button
                    key={color}
                    onClick={() => updateSetting('anchorColor', color)}
                    className="w-8 h-8 rounded-full border-2 border-slate-200 dark:border-slate-700 transition-transform hover:scale-110 flex items-center justify-center"
                    style={{ backgroundColor: color }}
                  >
                    {settings.anchorColor === color && <Check size={16} className="text-white" />}
                  </button>
                ))}
              </div>
            </div>

            <div className="p-5 flex justify-between items-center">
              <span>Font Color (Side Text)</span>
              <div className="flex gap-2">
                {fontColors.map((color) => (
                  <button
                    key={color}
                    onClick={() => updateSetting('fontColor', color)}
                    className="w-8 h-8 rounded-full border-2 border-slate-200 dark:border-slate-700 transition-transform hover:scale-110 flex items-center justify-center"
                    style={{ backgroundColor: color }}
                  >
                    {settings.fontColor === color && <Check size={16} className={color === '#FFFFFF' ? 'text-black' : 'text-white'} />}
                  </button>
                ))}
              </div>
            </div>

            <div className="p-5 flex justify-between items-center">
              <span>Center Guides</span>
              <button 
                onClick={() => updateSetting('showGuides', !settings.showGuides)}
                className={`w-12 h-6 rounded-full transition-colors relative ${settings.showGuides ? 'bg-blue-500' : 'bg-slate-300 dark:bg-slate-700'}`}
              >
                <div className={`absolute top-1 w-4 h-4 bg-white rounded-full transition-all ${settings.showGuides ? 'left-7' : 'left-1'}`}></div>
              </button>
            </div>
          </div>
        </section>

        {/* Reading Mechanics */}
        <section>
          <h2 className="text-xs font-bold uppercase tracking-widest text-slate-400 mb-4 px-2">Reading Mechanics</h2>
          <div className="bg-slate-50 dark:bg-slate-900 rounded-3xl overflow-hidden divide-y divide-slate-200 dark:divide-slate-800">
            <div className="p-5">
              <div className="flex justify-between items-center mb-1">
                <span>Smart Pacing</span>
                <button 
                  onClick={() => updateSetting('smartPacing', !settings.smartPacing)}
                  className={`w-12 h-6 rounded-full transition-colors relative ${settings.smartPacing ? 'bg-blue-500' : 'bg-slate-300 dark:bg-slate-700'}`}
                >
                  <div className={`absolute top-1 w-4 h-4 bg-white rounded-full transition-all ${settings.smartPacing ? 'left-7' : 'left-1'}`}></div>
                </button>
              </div>
              <p className="text-xs text-slate-500">Pauses slightly on punctuation for better natural flow.</p>
            </div>

            <div className="p-5">
              <div className="flex justify-between items-center mb-1">
                <span>Speed Variability</span>
                <button 
                  onClick={() => updateSetting('speedVariability', !settings.speedVariability)}
                  className={`w-12 h-6 rounded-full transition-colors relative ${settings.speedVariability ? 'bg-blue-500' : 'bg-slate-300 dark:bg-slate-700'}`}
                >
                  <div className={`absolute top-1 w-4 h-4 bg-white rounded-full transition-all ${settings.speedVariability ? 'left-7' : 'left-1'}`}></div>
                </button>
              </div>
              <p className="text-xs text-slate-500">Slower for longer words, faster for shorter words. Maintains same overall WPM.</p>
            </div>

            <div className="p-5">
              <div className="flex justify-between items-center mb-2">
                <span>Rewind on Pause</span>
                <select 
                  value={settings.rewindOnPause}
                  onChange={(e) => updateSetting('rewindOnPause', e.target.value as any)}
                  className="bg-slate-200 dark:bg-slate-800 rounded-xl px-3 py-1.5 text-sm focus:outline-none"
                >
                  <option value="off">Off</option>
                  <option value="5">5 words</option>
                  <option value="10">10 words</option>
                  <option value="sentence">Sentence start</option>
                </select>
              </div>
              <p className="text-xs text-slate-500">Automatically jumps back when resuming to re-establish context.</p>
            </div>
          </div>
        </section>

        {/* About */}
        <section>
          <h2 className="text-xs font-bold uppercase tracking-widest text-slate-400 mb-4 px-2">About</h2>
          <div className="bg-slate-50 dark:bg-slate-900 rounded-3xl overflow-hidden divide-y divide-slate-200 dark:divide-slate-800">
            <div className="p-5 flex justify-between items-center">
              <span>Version</span>
              <span className="text-slate-500">1.1.0</span>
            </div>
            <button className="w-full p-5 flex justify-between items-center hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors">
              <div className="flex items-center gap-2">
                <HelpCircle size={18} className="text-blue-500" />
                <span>Help & Tutorial</span>
              </div>
            </button>
          </div>
        </section>
      </div>
    </div>
  );
};

export default SettingsView;
