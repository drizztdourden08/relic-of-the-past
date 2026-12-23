/* @layer bridge-wasm @kind logic */
import type { DungeonRecord, Requirement } from '@rotp/game-data';
import { dungeonChecks } from '../writers';
import { NEW_FILE } from './presets.constants';
import { requirementClosure } from './requirement-closure';
import { sphereOrder } from './sphere-order';
import type { PresetStep } from './preset.type';

const NOT_PLAYED = -1;

const spheresOfDungeon = (dungeon: DungeonRecord): number[] => {
  const { sphereOf } = sphereOrder();
  return dungeonChecks(dungeon).flatMap(({ id }) => sphereOf.get(id) ?? []);
};

const sphereOfStep = (step: PresetStep): number => {
  const { played, sphereOf } = sphereOrder();
  if ('check' in step) return sphereOf.get(step.check.id) ?? NOT_PLAYED;
  if ('dungeon' in step) return Math.max(NOT_PLAYED, ...spheresOfDungeon(step.dungeon));
  return played.find(({ check }) => check.vanillaItemIds.includes(step.itemId))?.sphere ?? NOT_PLAYED;
};

/**
 * The round of the normal game a target is reached in: every earlier round is behind the
 * player. A dungeon is reached with its first check. An event of the open land is reached
 * one round after the last thing its needs ask for on a new file.
 */
const arrivalSphere = (dungeon: DungeonRecord | null, goals: readonly (Requirement | undefined)[]): number => {
  if (dungeon !== null) {
    const spheres = spheresOfDungeon(dungeon);
    return spheres.length === 0 ? 0 : Math.min(...spheres);
  }
  const steps = goals.flatMap((goal) => requirementClosure(goal, NEW_FILE));
  return Math.max(NOT_PLAYED, ...steps.map(sphereOfStep)) + 1;
};

export { arrivalSphere };
