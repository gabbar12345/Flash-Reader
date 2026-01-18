
import { Settings } from './types';

export const DEFAULT_SETTINGS: Settings = {
  theme: 'system',
  anchorColor: '#FF0000', // Bright Red
  fontColor: '#808080',   // Default Gray for side text
  smartPacing: true,
  speedVariability: true,
  rewindOnPause: '5',
  fontSize: 48, // Base font size in px
  showGuides: true,
};

export const SPEED_STEP = 25;
export const MIN_SPEED = 50;
export const MAX_SPEED = 1500;
export const DEFAULT_SPEED = 300;

export const SAMPLE_TEXT = `Speed reading is any of several techniques used to improve one's ability to read quickly. Speed reading methods include chunking and minimizing subvocalization. The many available speed reading training programs include books, videos, software, and seminars. 

Rapid Serial Visual Presentation (RSVP) is a method of displaying information where text is presented one word at a time in a fixed position. This eliminates the need for eye movements (saccades), which are a significant bottleneck in traditional reading. 

By centering the 'Optimal Recognition Point' of each word, the reader's focus remains stationary, allowing the brain to process text at much higher speeds with reduced fatigue.`;
