/* @layer bridge-wasm @kind logic */
import type { CheckId, DungeonRecord } from '@rotp/game-data';
import { dungeonsBehind } from './dungeons-behind';
import { playedWith } from './played-with';
import type { PlacedTarget } from './preset.type';

const playedBefore = (target: PlacedTarget, dungeon: DungeonRecord | null): readonly CheckId[] => (
  playedWith(target, dungeonsBehind(target, dungeon))
);

export { playedBefore };
