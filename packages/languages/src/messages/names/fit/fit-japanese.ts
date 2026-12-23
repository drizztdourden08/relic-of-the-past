/* @layer shared-game @kind logic */
import { canLower } from '../resolve/can-lower';
import { lowerNames } from '../resolve/lower-names';
import { resolveNames } from '../resolve/resolve-names';
import { changedNames } from './changed-names';
import type { FitEntryInput, FitEntryOutput, FitResult } from './fit.type';
import { japaneseReader } from './japanese-reader';
import { strangeLetters } from './strange-letters';

const fitJapanese = (input: Pick<FitEntryInput, 'entryId' | 'tokens' | 'index' | 'rules'>): FitEntryOutput => {
  const { entryId, tokens, rules } = input;
  const strangeIn = (text: string): string[] => strangeLetters(text, japaneseReader);
  let { index } = input;
  let result: FitResult = { where: { entryId }, status: 'fits', names: [] };

  for (;;) {
    const strange = changedNames(tokens, index, rules).filter((name) => strangeIn(name.text).length > 0);
    const names = [...new Set(strange.map((name) => name.key))];
    if (names.length === 0) break;
    if (result.status === 'fits') {
      const detail = [...new Set(strange.flatMap((name) => strangeIn(name.text)))].join(' ');
      result = { where: { entryId }, status: 'bad-glyph', names, detail };
    }
    if (!canLower(index, names)) break;
    index = lowerNames(index, names);
  }
  return { tokens: resolveNames(tokens, index, rules), changed: result.status !== 'fits', result };
};

export { fitJapanese };
