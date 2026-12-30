/* @layer bridge-wasm @kind logic */
import type { PlainReceiptLine, RowsReceiptLine } from '@rotp/game-core';
import { tellerRow, tellerWords } from '@rotp/randomizer';
import { entryAt } from './entry-at';
import { isLastPage } from './is-last-page';
import { EMPTY_ROW } from './tellers.constants';
import type { TellerVisit, TellerVoice } from './tellers.type';

const menuLine = (visit: TellerVisit, { voice }: TellerVoice): RowsReceiptLine => {
  const leave = tellerWords('leave', voice);
  const rowOf = (row: number): PlainReceiptLine => {
    const entry = entryAt(visit, row);
    return entry ? tellerRow(entry.help, entry.price, entry.amount, voice) : leave;
  };
  const isShort = entryAt(visit, 1) === undefined;
  const last = isShort ? EMPTY_ROW : leave;
  return { rows: [rowOf(0), rowOf(1), isLastPage(visit) ? last : tellerWords('more', voice)] };
};

export { menuLine };
