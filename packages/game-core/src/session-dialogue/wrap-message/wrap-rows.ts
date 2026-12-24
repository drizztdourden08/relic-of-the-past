/* @layer bridge-wasm @kind logic */
import { balanceRows } from '../../receipt-text/highlight-markup';
import { rowMeasureOf } from './row-measure-of';
import { LINE_WIDTH_PX } from './wrap-message.constants';
import { wrapUnits } from './wrap-units';

const wrapRows = (text: string, alphabet: readonly string[], widths: Uint8Array): string[] => {
  const widthOf = rowMeasureOf(alphabet, widths);
  const spacePx = widthOf(' ');
  const rows: string[] = [];
  let row = '';
  let rowPx = 0;
  for (const word of wrapUnits(text, widthOf)) {
    const wordPx = widthOf(word);
    if (row !== '' && rowPx + spacePx + wordPx > LINE_WIDTH_PX) {
      rows.push(row);
      row = word;
      rowPx = wordPx;
      continue;
    }
    rowPx += row === '' ? wordPx : spacePx + wordPx;
    row = row === '' ? word : `${row} ${word}`;
  }
  if (row !== '') rows.push(row);
  return balanceRows(rows);
};

export { wrapRows };
