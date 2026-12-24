/* @layer bridge-wasm @kind logic */
import { getCheck } from '@rotp/game-data';
import type { CheckId, DungeonRecord, Requirement } from '@rotp/game-data';
import { normalPlayNeeds } from '@rotp/randomizer';
import { dungeonChecks } from '../writers';
import { playedBefore } from './played-before';
import { CHEST_PARTS } from './presets.constants';
import type { PlacedTarget } from './preset.type';

const needsOf = (id: CheckId): Requirement[] => {
  const { kind, vanillaItemIds } = getCheck(id);
  if (kind === 'event' || vanillaItemIds.some((itemId) => CHEST_PARTS[itemId] !== undefined)) return [{ checkId: id }];
  return vanillaItemIds.map((itemId) => ({ itemId }));
};

const entranceNeeds = (target: PlacedTarget, dungeon: DungeonRecord): Requirement => {
  const inside = dungeonChecks(dungeon).map(({ id }) => id);
  return { allOf: normalPlayNeeds(playedBefore(target, dungeon), inside).flatMap(needsOf) };
};

export { entranceNeeds };
