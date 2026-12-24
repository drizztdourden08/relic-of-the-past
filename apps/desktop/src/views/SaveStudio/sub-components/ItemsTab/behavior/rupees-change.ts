/* @layer renderer-components @kind logic */
import { fieldById, fieldChange, writeField } from '@rotp/game-core';
import type { ChangeRequest, SaveField } from '@rotp/game-core';
import { RUPEES_SHOWN_ID } from '../ItemsTab.constants';

const rupeesChange = (block: Uint8Array, wallet: SaveField, value: number): ChangeRequest => {
  const edit = fieldChange(block, wallet, value);
  const shown = fieldById(RUPEES_SHOWN_ID);
  return shown === null ? edit : { ...edit, writes: [...edit.writes, ...writeField(block, shown, value)] };
};

export { rupeesChange };
