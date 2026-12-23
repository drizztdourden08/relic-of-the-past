/* @layer renderer-components @kind logic */
import { fieldById, fieldChange, writeField } from '@rotp/game-core';
import type { NewChange, SaveField } from '@rotp/game-core';
import { RUPEES_SHOWN_ID } from '../ItemsTab.constants';

/** A rupee edit writes the wallet and the number the counter shows, so the counter does not roll when the file loads. */
const rupeesChange = (block: Uint8Array, wallet: SaveField, value: number): NewChange => {
  const edit = fieldChange(block, wallet, value);
  const shown = fieldById(RUPEES_SHOWN_ID);
  return shown === null ? edit : { ...edit, writes: [...edit.writes, ...writeField(block, shown, value)] };
};

export { rupeesChange };
