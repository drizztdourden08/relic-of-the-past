/* @layer shared-game @kind logic */
import { LIVES_USED_BYTES, LIVES_USED_ID, templateLanguage } from '@rotp/asset-extraction';
import type { ScreenTable } from '@rotp/asset-extraction';
import type { LanguageSet } from '../../types';
import { creditsFontOf } from './credits-font-of';
import { LIVES_USED_WORDS } from './lives-used-words.constants';

const livesUsedTables = (set: LanguageSet): ScreenTable[] => {
  const font = creditsFontOf(set);
  if (font === null) return [];
  const language = set.script === 'japanese' ? 'ja' : templateLanguage(set.id, set.base);
  const bytes = new Uint8Array(LIVES_USED_BYTES);
  bytes[0] = font;
  bytes.set(new TextEncoder().encode(LIVES_USED_WORDS[language]), 1);
  return [{ id: LIVES_USED_ID, bytes }];
};

export { livesUsedTables };
