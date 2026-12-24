/* @layer bridge-wasm @kind logic */
import { getCheck, getDungeon } from '@rotp/game-data';
import type { DungeonRecord } from '@rotp/game-data';
import { clearDungeon } from './clear-dungeon';
import { collectCheck } from './collect-check';
import { fileState } from './file-state';
import { followOnEvents } from './follow-on-events';
import { LOADOUTS } from './loadouts.constants';
import { playUntil } from './play-until';
import { presetOutcome } from './preset-outcome';
import { INTRO_CHECK_IDS, PRE_RESCUE_CHECK_IDS, RESCUE_CHECK_ID } from './presets.constants';
import { requirementClosure } from './requirement-closure';
import { runSteps } from './run-steps';
import { startBlock } from './start-block';
import { targetDungeon } from './target-dungeon';
import { targetGoals } from './target-goals';
import type { FillMode, PlacedTarget, PresetPlan, PresetRequest, PresetWork } from './preset.type';

const startsBeforeRescue = (target: PlacedTarget, dungeon: DungeonRecord | null): boolean => {
  if (dungeon !== null) return dungeon.id === getCheck(RESCUE_CHECK_ID).dungeonId;
  return target.kind === 'event-ready' && PRE_RESCUE_CHECK_IDS.includes(target.checkId);
};

const planPlaced = (work: PresetWork, target: PlacedTarget, mode: FillMode): void => {
  const dungeon = targetDungeon(target);
  const goals = targetGoals(target, dungeon);
  if (!startsBeforeRescue(target, dungeon)) for (const id of INTRO_CHECK_IDS) collectCheck(work, getCheck(id));
  if (mode === 'as-played') playUntil(work, target, dungeon);
  for (const goal of goals) runSteps(work, requirementClosure(goal, { state: fileState(work.scratch), withWayThere: true }));
  if (target.kind === 'dungeon-done') clearDungeon(work, getDungeon(target.dungeonId));
  if (mode === 'as-played') followOnEvents(work);
};

const planPreset = ({ target, mode, block, start = 'file' }: PresetRequest): PresetPlan => {
  const from = startBlock(block, start);
  const work: PresetWork = { scratch: from.slice(), refused: [], handled: new Set() };
  if (target.kind === 'loadout') LOADOUTS[target.loadoutId](work.scratch);
  else planPlaced(work, target, mode);
  return presetOutcome(block, from, work);
};

export { planPreset };
