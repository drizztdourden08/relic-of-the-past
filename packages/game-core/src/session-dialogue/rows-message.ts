/* @layer bridge-wasm @kind logic */
import { receiptLineCandidates } from '../receipt-text/receipt-line.type';
import { toDialogueText } from './dialogue-text';
import { CHOOSE_ROW_COMMAND, ROW_COMMANDS } from './message-commands.constants';
import { JAPANESE_ROW_INDENT, ROW_INDENTS } from './rows-message.constants';
import { fitsRows, lastOf } from './wrap-message';
import type { DialogueCharset } from '@rotp/game-data';
import type { RowsReceiptLine } from '../receipt-text/receipt-line.type';

const indentsOf = ({ choiceIndents }: DialogueCharset): typeof ROW_INDENTS =>
  (choiceIndents === undefined ? ROW_INDENTS : { picked: choiceIndents.yes.trimStart(), other: JAPANESE_ROW_INDENT });

const rowsMessageText = ({ rows }: RowsReceiptLine, charset: DialogueCharset): string => {
  const { picked, other } = indentsOf(charset);
  return rows.map((row, at) => {
    const indent = at === 0 ? picked : other;
    const candidates = receiptLineCandidates(row).map((text) => `${indent}${toDialogueText(text, charset)}`);
    const fits = candidates.find((candidate) => fitsRows(candidate, 1, charset.alphabet, charset.widths));
    return `${ROW_COMMANDS[at] ?? ''}${fits ?? lastOf(candidates, 'A row of a choice has no text')}`;
  }).join('') + CHOOSE_ROW_COMMAND;
};

export { rowsMessageText };
