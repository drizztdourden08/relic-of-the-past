/* @layer bridge-wasm @kind logic */
import { parseGameUIBuffer, wasmGetGameUIState } from '@rotp/game-core';
import type { TileReq } from '@rotp/game-data';
import { GLOVE_ITEMS, SLOT_ITEMS } from './hand-play.constants';

const handFloodItems = (): TileReq[] => {
  const ui = wasmGetGameUIState();
  if (!ui) return ['lift.1'];
  const { equipment, inventory } = parseGameUIBuffer(ui.heap, ui.ptr);
  return [
    'lift.1',
    ...GLOVE_ITEMS.slice(0, equipment.gloves),
    ...(equipment.boots ? ['boots' as const] : []),
    ...(equipment.flippers ? ['flippers' as const] : []),
    ...SLOT_ITEMS.filter(({ slot }) => (inventory.items[slot] ?? 0) >= 1).map(({ item }) => item),
  ];
};

export { handFloodItems };
