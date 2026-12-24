/* @layer bridge-wasm @kind logic */
import { stripHighlight } from '../../receipt-text/highlight-markup';
import { splitWideUnit } from './split-wide-unit';
import { LETTER_OR_DIGIT } from './wrap-message.constants';
import type { RowMeasure } from './row-measure.type';

const isLoneSymbol = (word: string): boolean => {
  const bare = stripHighlight(word);
  return bare !== '' && !LETTER_OR_DIGIT.test(bare);
};

const wrapUnits = (text: string, widthOf: RowMeasure): string[] => {
  const words = text.split(' ');
  const units: string[] = [];
  for (let i = 0; i < words.length; i += 1) {
    const word = words[i] ?? '';
    const next = words[i + 1];
    const joined = units.at(-1);
    if (isLoneSymbol(word) && joined !== undefined && next !== undefined) {
      units[units.length - 1] = `${joined} ${word} ${next}`;
      i += 1;
      continue;
    }
    units.push(word);
  }
  return units.flatMap((unit) => splitWideUnit(unit, widthOf));
};

export { wrapUnits };
