/* @layer shared-game @kind logic */
import type { ItemId } from '@rotp/game-data';
import { LOOK_MIX, LOOK_SHIFT, LOOKS_PER_PLACE, TRAPS } from './trap-look-at.constants';
import type { SeedTraps } from './traps.type';

const trapLookAt = ({ looks }: SeedTraps, item: string, room: number): ItemId | null | undefined => {
  const kind = TRAPS.indexOf(item);
  if (kind === -1) return undefined;
  return looks[Math.imul(room * LOOKS_PER_PLACE + kind, LOOK_MIX) >>> LOOK_SHIFT] ?? null;
};

export { trapLookAt };
