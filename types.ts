
export type Theme = 'light' | 'dark' | 'system';

export interface Settings {
  theme: Theme;
  anchorColor: string;
  fontColor: string;
  smartPacing: boolean;
  speedVariability: boolean;
  rewindOnPause: 'off' | '5' | '10' | 'sentence';
  fontSize: number;
  showGuides: boolean;
}

export interface WordData {
  original: string;
  left: string;
  anchor: string;
  right: string;
  delayMultiplier: number;
}

export type ViewState = 'home' | 'reader' | 'settings';
