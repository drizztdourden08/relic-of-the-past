/* @layer renderer-components @kind logic */
import type { HudWords } from '@rotp/hud';
import type { WordsMode } from './words-text.type';

const wordsInMode = (mode: WordsMode, spoken: string): HudWords => {
  if (mode === 'one') return spoken;
  return mode === 'key' ? { key: '' } : { words: { en: spoken } };
};

export { wordsInMode };
