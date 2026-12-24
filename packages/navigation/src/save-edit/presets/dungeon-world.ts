/* @layer bridge-wasm @kind logic */
import { getRegion } from '@rotp/game-data';
import type { DungeonRecord } from '@rotp/game-data';

const dungeonWorld = ({ regionIds }: DungeonRecord): 'light' | 'dark' => {
  const [first] = regionIds;
  return first !== undefined && getRegion(first).world === 'dark' ? 'dark' : 'light';
};

export { dungeonWorld };
