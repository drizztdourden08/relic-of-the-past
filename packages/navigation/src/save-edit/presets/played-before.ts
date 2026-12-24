/* @layer bridge-wasm @kind logic */
import { getCheck } from '@rotp/game-data';
import type { CheckId, DungeonRecord } from '@rotp/game-data';
import { DUNGEON_ORDER, normalPlayOrder } from '@rotp/randomizer';
import { dungeonsBehind } from './dungeons-behind';
import { storyEvents } from './story-events';
import type { PlacedTarget } from './preset.type';

const storyFrom = (target: PlacedTarget): ReadonlySet<CheckId> => {
  const story = storyEvents().map(({ id }) => id);
  const at = target.kind === 'event-ready' ? story.indexOf(target.checkId) : -1;
  return new Set(at < 0 ? [] : story.slice(at));
};

const playedBefore = (target: PlacedTarget, dungeon: DungeonRecord | null): readonly CheckId[] => {
  const behind = dungeonsBehind(target, dungeon);
  const ahead = new Set(DUNGEON_ORDER.filter((id) => !behind.includes(id)));
  const later = storyFrom(target);
  return normalPlayOrder((id) => {
    const { dungeonId } = getCheck(id);
    return later.has(id) || (dungeonId !== undefined && ahead.has(dungeonId));
  });
};

export { playedBefore };
