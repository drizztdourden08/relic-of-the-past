/* @layer bridge-wasm @kind logic */
import { getCheck, getDungeon } from '@rotp/game-data';
import type { DungeonId, DungeonRecord } from '@rotp/game-data';
import { clearDungeon } from './clear-dungeon';
import { collectCheck } from './collect-check';
import { dungeonsBehind } from './dungeons-behind';
import { fileState } from './file-state';
import { playedBefore } from './played-before';
import { requirementClosure } from './requirement-closure';
import { runSteps } from './run-steps';
import type { PlacedTarget, PresetWork } from './preset.type';

const clearBehind = (work: PresetWork, dungeonId: DungeonId): void => {
  const behind = getDungeon(dungeonId);
  const boss = behind.bossCheckId === undefined ? undefined : getCheck(behind.bossCheckId).requirements;
  runSteps(work, requirementClosure(boss, { state: fileState(work.scratch), withWayThere: true }));
  clearDungeon(work, behind);
};

const playUntil = (work: PresetWork, target: PlacedTarget, dungeon: DungeonRecord | null): void => {
  for (const id of playedBefore(target, dungeon)) collectCheck(work, getCheck(id));
  for (const dungeonId of dungeonsBehind(target, dungeon)) clearBehind(work, dungeonId);
};

export { playUntil };
