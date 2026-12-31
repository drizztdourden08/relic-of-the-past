/* @layer bridge-wasm @kind logic */
import { DUNGEON_KEYS_OFFSET } from '@rotp/game-core';
import { PALACE_STEP } from './dungeon-notices.constants';
import type { DungeonSave } from './dungeon-notices.type';

const heldSmallKeys = ({ byteAt, live }: DungeonSave, palaceIndex: number): number =>
  (live?.palaceIndex === palaceIndex ? live.smallKeys : byteAt(DUNGEON_KEYS_OFFSET + palaceIndex / PALACE_STEP));

export { heldSmallKeys };
