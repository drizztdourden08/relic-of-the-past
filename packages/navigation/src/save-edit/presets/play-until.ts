/* @layer bridge-wasm @kind logic */
import { getCheck, getDungeon } from '@rotp/game-data';
import type { DungeonId, DungeonRecord, Requirement } from '@rotp/game-data';
import { DUNGEON_ORDER } from '@rotp/randomizer';
import { arrivalSphere } from './arrival-sphere';
import { clearDungeon } from './clear-dungeon';
import { collectCheck } from './collect-check';
import { fileState } from './file-state';
import { requirementClosure } from './requirement-closure';
import { runSteps } from './run-steps';
import { sphereOrder } from './sphere-order';
import { storyAnchor } from './story-anchor';
import type { PlacedTarget, PresetWork } from './preset.type';

const dungeonsBehind = (target: PlacedTarget, dungeon: DungeonRecord | null): readonly DungeonId[] => {
  if (dungeon !== null) return DUNGEON_ORDER.slice(0, Math.max(0, DUNGEON_ORDER.indexOf(dungeon.id)));
  const anchor = target.kind === 'event-ready' ? storyAnchor(target.checkId) : undefined;
  return anchor === undefined ? [] : DUNGEON_ORDER.slice(0, DUNGEON_ORDER.indexOf(anchor) + 1);
};

const clearBehind = (work: PresetWork, dungeonId: DungeonId): void => {
  const behind = getDungeon(dungeonId);
  const boss = behind.bossCheckId === undefined ? undefined : getCheck(behind.bossCheckId).requirements;
  runSteps(work, requirementClosure(boss, fileState(work.scratch)));
  clearDungeon(work, behind);
};

/**
 * Plays the normal game up to a target: every check of the rounds before it is collected
 * in the order the logic takes them, and every dungeon a normal run clears before it is
 * cleared. The target's own dungeon is left untouched.
 */
const playUntil = (work: PresetWork, target: PlacedTarget, dungeon: DungeonRecord | null, goals: readonly (Requirement | undefined)[]): void => {
  const arrival = arrivalSphere(dungeon, goals);
  for (const { sphere, check } of sphereOrder().played) {
    if (sphere < arrival && (dungeon === null || check.dungeonId !== dungeon.id)) collectCheck(work, check);
  }
  for (const dungeonId of dungeonsBehind(target, dungeon)) clearBehind(work, dungeonId);
};

export { playUntil };
