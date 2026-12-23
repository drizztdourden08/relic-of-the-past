/* @layer bridge-wasm @kind logic */
import { getCheck } from '@rotp/game-data';
import type { DungeonRecord, Requirement } from '@rotp/game-data';
import { sphereOrder } from './sphere-order';
import type { PlacedTarget } from './preset.type';

const dungeonGoals = ({ id, bossCheckId }: DungeonRecord): (Requirement | undefined)[] => {
  const first = sphereOrder().played.find(({ check }) => check.dungeonId === id)?.check;
  return [first?.requirements, bossCheckId === undefined ? undefined : getCheck(bossCheckId).requirements];
};

/**
 * What a target asks of the file, in the order it is met: for an event its own needs, for
 * a dungeon the needs of the first check the logic collects in it and then of its boss.
 */
const targetGoals = (target: PlacedTarget, dungeon: DungeonRecord | null): (Requirement | undefined)[] => {
  if (target.kind !== 'event-ready') return dungeon === null ? [] : dungeonGoals(dungeon);
  const event = getCheck(target.checkId);
  return [event.derived ?? event.requirements];
};

export { targetGoals };
