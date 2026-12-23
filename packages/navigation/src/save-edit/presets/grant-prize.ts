/* @layer bridge-wasm @kind logic */
import { fieldById } from '@rotp/game-core';
import type { ItemId } from '@rotp/game-data';
import { CRYSTAL_BITS, PENDANT_BITS } from '../../tracker/item-ids';
import { CRYSTAL_FIELD_ID, PENDANT_FIELD_ID } from './presets.constants';
import type { Granter } from './preset.type';

const setBit = (scratch: Uint8Array, fieldId: string, bits: readonly (readonly [number, ItemId])[], itemId: ItemId): void => {
  const mask = bits.find(([, id]) => id === itemId)?.[0];
  const offset = fieldById(fieldId)?.offset;
  if (mask === undefined || offset === undefined) return;
  scratch[offset] = (scratch[offset] ?? 0) | mask;
};

/** Sets the bit of a pendant or a crystal in the byte the game keeps them in. */
const grantPrize: Granter = (scratch, itemId) => {
  setBit(scratch, PENDANT_FIELD_ID, PENDANT_BITS, itemId);
  setBit(scratch, CRYSTAL_FIELD_ID, CRYSTAL_BITS, itemId);
};

export { grantPrize };
