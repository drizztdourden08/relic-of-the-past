/* @layer bridge-wasm @kind logic */
import type { CheckRecord } from '@rotp/game-data';

const canGrantVanilla = (check: CheckRecord): boolean => {
  const { roomId, chestIndex, roomFlag, flagType, flagMask, itemId, spriteType, postGfx } = check.gameId;
  if (roomFlag !== undefined) return false;
  if (check.kind === 'npc') {
    return flagType !== undefined && flagMask !== undefined && itemId !== undefined
      && spriteType !== undefined && postGfx !== undefined;
  }
  return roomId !== undefined && chestIndex !== undefined;
};

export { canGrantVanilla };
