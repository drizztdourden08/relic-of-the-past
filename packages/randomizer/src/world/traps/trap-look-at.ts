/* @layer shared-game @kind logic */
import { TRAP_ITEMS } from '@rotp/game-data';
import type { ItemId } from '@rotp/game-data';
import { LOOK_MIX, LOOK_SHIFT, LOOKS_PER_PLACE } from './trap-look.constants';
import type { SeedTraps } from './traps.type';

const TRAPS: readonly string[] = Object.values(TRAP_ITEMS);

const trapLookAt = ({ looks }: SeedTraps, item: string, room: number): ItemId | null | undefined => {
  const kind = TRAPS.indexOf(item);
  if (kind === -1) return undefined;
  return looks[Math.imul(room * LOOKS_PER_PLACE + kind, LOOK_MIX) >>> LOOK_SHIFT] ?? null;
};

export { trapLookAt };
