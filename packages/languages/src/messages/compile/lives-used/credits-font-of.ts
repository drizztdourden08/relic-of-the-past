/* @layer shared-game @kind logic */
import type { LanguageSet } from '../../types';
import {
  EUROPEAN_CREDITS, EUROPEAN_LETTER_I, JAPANESE_CREDITS, LATIN_LETTERS, US_CREDITS,
} from './credits-font.constants';

const creditsFontOf = ({ screens, script }: Pick<LanguageSet, 'screens' | 'script'>): number | null => {
  if (!screens) return US_CREDITS;
  if (script === 'japanese') return JAPANESE_CREDITS;
  const tiles = new Set(screens.credits.map);
  if (!LATIN_LETTERS.every(tile => tiles.has(tile))) return null;
  return tiles.has(EUROPEAN_LETTER_I) ? EUROPEAN_CREDITS : US_CREDITS;
};

export { creditsFontOf };
