/* @layer renderer-hud @kind logic */
import { DOUBLED, NASAL, SYLLABLES, SYLLABLE_STARTS, VOWELS } from './romaji.constants';
import type { RomajiStep } from './romaji.type';

const stepRomaji = (pending: string, key: string): RomajiStep => {
  const typed = pending + key;
  const kana = SYLLABLES.get(typed);
  if (kana !== undefined) return { kana, pending: '' };
  if (SYLLABLE_STARTS.has(typed)) return { kana: '', pending: typed };
  if (pending === '') return { kana: '', pending: '' };
  const isDoubled = key === pending[0] && !VOWELS.includes(key);
  const before = pending === 'n' ? NASAL : '';
  const next = isDoubled || typed === 'tc' ? { kana: DOUBLED, pending: key } : stepRomaji('', key);
  return { kana: `${before}${next.kana}`, pending: next.pending };
};

export { stepRomaji };
