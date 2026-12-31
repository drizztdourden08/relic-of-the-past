/* @layer bridge-wasm @kind logic */
import { SRM_GEAR_OWNED, blockOffsetOf } from '@rotp/game-core';
import { itemAt } from '../../checked-access';
import { heapDungeonSave } from '../dungeon-notices';
import { isSettledPlay } from '../flag-polling';
import type { WasmModule } from '../flag-polling';
import { parseInventoryBuffer } from '../inventory';
import { keptHoldingsOf } from './kept-holdings-of';
import type { KeptSave } from './kept-holdings.type';

const pointerOf = (mod: WasmModule, name: string): number => Number(mod.ccall(name, 'number', [], []));

const liveKeptSave = (mod: WasmModule): KeptSave | null => {
  const heap = mod.HEAPU8;
  const block = pointerOf(mod, 'WasmGetRoomFlags');
  const inventory = pointerOf(mod, 'WasmGetInventoryState');
  if (!heap || inventory === 0 || !isSettledPlay(heap, block, pointerOf(mod, 'WasmGetOverworldFlags'))) return null;
  const ownedTier = (kind: number): number => itemAt(heap, block + blockOffsetOf(SRM_GEAR_OWNED) + kind);
  return { holdings: keptHoldingsOf(parseInventoryBuffer(heap, inventory), ownedTier), dungeons: heapDungeonSave(heap, block) };
};

export { liveKeptSave };
