/* @layer bridge-wasm @kind logic */
import { getCheck, getDungeon } from '@rotp/game-data';
import type { DungeonRecord } from '@rotp/game-data';
import type { PlacedTarget } from './preset.type';

const targetDungeon = (target: PlacedTarget): DungeonRecord | null => {
  if (target.kind !== 'event-ready') return getDungeon(target.dungeonId);
  const { dungeonId } = getCheck(target.checkId);
  return dungeonId === undefined ? null : getDungeon(dungeonId);
};

export { targetDungeon };
