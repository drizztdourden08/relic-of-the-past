/* @layer bridge-wasm @kind logic */
import type { CheckId, DungeonId, DungeonRecord } from '@rotp/game-data';
import { DUNGEON_ORDER, normalPlayOpens } from '@rotp/randomizer';
import { playedWith } from './played-with';
import { storyAnchor } from './story-anchor';
import type { PlacedTarget } from './preset.type';

const eventDungeons = (target: PlacedTarget, checkId: CheckId): readonly DungeonId[] => {
  const anchor = storyAnchor(checkId);
  const fewest = anchor === undefined ? 0 : DUNGEON_ORDER.indexOf(anchor) + 1;
  const routes = DUNGEON_ORDER.map((_, at) => DUNGEON_ORDER.slice(0, at)).slice(fewest);
  return routes.find((behind) => normalPlayOpens(playedWith(target, behind), [checkId])) ?? DUNGEON_ORDER.slice(0, fewest);
};

const dungeonsBehind = (target: PlacedTarget, dungeon: DungeonRecord | null): readonly DungeonId[] => {
  if (dungeon !== null) return DUNGEON_ORDER.slice(0, Math.max(0, DUNGEON_ORDER.indexOf(dungeon.id)));
  return target.kind === 'event-ready' ? eventDungeons(target, target.checkId) : [];
};

export { dungeonsBehind };
