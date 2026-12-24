/* @layer bridge-wasm @kind logic */
import type { DungeonId, DungeonRecord } from '@rotp/game-data';
import { DUNGEON_ORDER } from '@rotp/randomizer';
import { storyAnchor } from './story-anchor';
import type { PlacedTarget } from './preset.type';

const dungeonsBehind = (target: PlacedTarget, dungeon: DungeonRecord | null): readonly DungeonId[] => {
  if (dungeon !== null) return DUNGEON_ORDER.slice(0, Math.max(0, DUNGEON_ORDER.indexOf(dungeon.id)));
  const anchor = target.kind === 'event-ready' ? storyAnchor(target.checkId) : undefined;
  return anchor === undefined ? [] : DUNGEON_ORDER.slice(0, DUNGEON_ORDER.indexOf(anchor) + 1);
};

export { dungeonsBehind };
