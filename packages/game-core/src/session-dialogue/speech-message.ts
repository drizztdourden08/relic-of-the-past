/* @layer bridge-wasm @kind logic */
import { receiptLineCandidates } from '../receipt-text/receipt-line.type';
import { toDialogueText } from './dialogue-text';
import { ROW_COMMANDS, STYLE_COMMANDS } from './message-commands.constants';
import { pageMessageText } from './page-message';
import { fitReceiptLine, wrapMessageText, wrapRows } from './wrap-message';
import type { DialogueCharset } from '@rotp/game-data';
import type { SpeechReceiptLine } from '../receipt-text/receipt-line.type';

const openingText = (candidates: readonly string[], charset: DialogueCharset): string => {
  const { alphabet, widths } = charset;
  const text = fitReceiptLine(candidates, alphabet, widths);
  const emptyRows = ROW_COMMANDS.slice(wrapRows(text, alphabet, widths).length).join('');
  return `${wrapMessageText(text, alphabet, widths)}${emptyRows}`;
};

const speechMessageText = ({ speech, style }: SpeechReceiptLine, charset: DialogueCharset): string =>
  (style === undefined ? '' : STYLE_COMMANDS[style]) + speech
    .map((page) => receiptLineCandidates(page).map((text) => toDialogueText(text, charset)))
    .map((candidates, at) => (at === 0 ? openingText(candidates, charset) : pageMessageText(candidates, charset)))
    .join('');

export { speechMessageText };
