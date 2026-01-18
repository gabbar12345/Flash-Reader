
import { WordData } from './types';

export function getOrpIndex(word: string): number {
  const length = word.length;
  if (length <= 1) return 0;
  if (length >= 2 && length <= 5) return 1;
  return 2;
}

export function processTextIntoWords(text: string, smartPacing: boolean, speedVariability: boolean): WordData[] {
  const rawWords = text.trim().split(/\s+/).filter(w => w.length > 0);
  
  // Calculate average length for speed variability normalization
  const avgLength = rawWords.length > 0 
    ? rawWords.reduce((acc, w) => acc + w.length, 0) / rawWords.length 
    : 5;

  return rawWords.map(word => {
    const orpIndex = getOrpIndex(word);
    const left = word.substring(0, orpIndex);
    const anchor = word.substring(orpIndex, orpIndex + 1);
    const right = word.substring(orpIndex + 1);
    
    let delayMultiplier = 1.0;
    
    // 1. Speed Variability: slow down for longer words, speed up for shorter words
    // normalized so the total duration (and thus avg WPM) remains exactly the same.
    if (speedVariability) {
      delayMultiplier = word.length / avgLength;
      // Clamp it so it doesn't get ridiculously fast or slow
      delayMultiplier = Math.max(0.5, Math.min(2.0, delayMultiplier));
    }
    
    // 2. Smart Pacing: Add extra weight for punctuation
    if (smartPacing) {
      const lastChar = word[word.length - 1];
      if (['.', '!', '?'].includes(lastChar)) {
        delayMultiplier *= 2.0;
      } else if ([',', ';', ':'].includes(lastChar)) {
        delayMultiplier *= 1.5;
      }
    }
    
    return {
      original: word,
      left,
      anchor,
      right,
      delayMultiplier
    };
  });
}

export function findLastSentenceStartIndex(words: WordData[], currentIndex: number): number {
  for (let i = currentIndex - 1; i >= 0; i--) {
    const prevWord = words[i].original;
    if (/[.!?]$/.test(prevWord)) {
      return i + 1;
    }
  }
  return 0;
}
