/* @layer shared-game @kind logic */
import { isChoiceLine } from './is-choice-line';
import { isPageLine } from './is-page-line';
import { isRowsLine } from './is-rows-line';
import { isSpeechLine } from './is-speech-line';
import type { ReceiptLine } from './receipt-line.type';

const receiptLineCandidates = (line: ReceiptLine): readonly string[] => {
  if (isChoiceLine(line)) return receiptLineCandidates(line.ask);
  if (isPageLine(line)) return receiptLineCandidates(line.page);
  if (isSpeechLine(line)) return line.speech.flatMap(receiptLineCandidates);
  if (isRowsLine(line)) return line.rows.flatMap(receiptLineCandidates);
  return typeof line === 'string' ? [line] : line;
};

export { receiptLineCandidates };
