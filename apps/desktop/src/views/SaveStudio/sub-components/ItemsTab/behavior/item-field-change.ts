/* @layer renderer-components @kind logic */
import { fieldChange } from '@rotp/game-core';
import type { NewChange, SaveField } from '@rotp/game-core';
import { RUPEES_ID } from '../ItemsTab.constants';
import { rupeesChange } from './rupees-change';

/** The change of one field of the Items tab: the wallet also writes the number its counter shows. */
const itemFieldChange = (block: Uint8Array, field: SaveField, value: number): NewChange => (
  field.id === RUPEES_ID ? rupeesChange(block, field, value) : fieldChange(block, field, value)
);

export { itemFieldChange };
