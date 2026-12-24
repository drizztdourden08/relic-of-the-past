/* @layer bridge-wasm @kind logic */
import { getCheck } from '@rotp/game-data';
import type { DungeonRecord, Requirement } from '@rotp/game-data';
import { entranceNeeds } from './entrance-needs';
import type { PlacedTarget } from './preset.type';

const targetGoals = (target: PlacedTarget, dungeon: DungeonRecord | null): (Requirement | undefined)[] => {
  if (target.kind === 'event-ready') {
    const event = getCheck(target.checkId);
    return [entranceNeeds(target, dungeon), event.derived ?? event.requirements];
  }
  if (dungeon === null) return [];
  const { bossCheckId } = dungeon;
  return [entranceNeeds(target, dungeon), bossCheckId === undefined ? undefined : getCheck(bossCheckId).requirements];
};

export { targetGoals };
