/* @layer shared-game @kind logic */
import type { ReceiptLine, SpeechReceiptLine } from './receipt-line.type';

const isSpeechLine = (line: ReceiptLine): line is SpeechReceiptLine => typeof line === 'object' && 'speech' in line;

export { isSpeechLine };
