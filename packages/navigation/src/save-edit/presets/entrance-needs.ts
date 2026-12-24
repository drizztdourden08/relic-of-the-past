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

const goalChecks = (target: PlacedTarget, dungeon: DungeonRecord | null): readonly CheckId[] => {
  if (dungeon !== null) return dungeonChecks(dungeon).map(({ id }) => id);
  return target.kind === 'event-ready' ? [target.checkId] : [];
};

const entranceNeeds = (target: PlacedTarget, dungeon: DungeonRecord | null): Requirement => (
  { allOf: normalPlayNeeds(playedBefore(target, dungeon), goalChecks(target, dungeon)).flatMap(needsOf) }
);

export { entranceNeeds };
