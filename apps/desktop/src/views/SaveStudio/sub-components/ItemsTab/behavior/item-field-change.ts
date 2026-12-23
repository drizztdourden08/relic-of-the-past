/* @layer renderer-components @kind logic */
import { fieldChange } from '@rotp/game-core';
import type { ChangeRequest, SaveField } from '@rotp/game-core';
import { RUPEES_ID } from '../ItemsTab.constants';
import { rupeesChange } from './rupees-change';

const itemFieldChange = (block: Uint8Array, field: SaveField, value: number): ChangeRequest => (
  field.id === RUPEES_ID ? rupeesChange(block, field, value) : fieldChange(block, field, value)
);

export { itemFieldChange };
