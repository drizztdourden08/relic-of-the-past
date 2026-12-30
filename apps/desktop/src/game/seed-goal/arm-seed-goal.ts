/* @layer bridge-wasm @kind logic */
import { getModule, wasmMapSetSwordGoal } from '@rotp/game-core';
import { GOAL_CONDITIONS, GOAL_HAND_IN_LINE } from '@rotp/randomizer';
import type { HintMessageArm, SeedGoal } from '@rotp/randomizer';
import { log } from '../../log-bus';
import { setSeedTableActive } from '../item-power';
import { seedGoalState } from './seed-goal-state';
import { AT_SAGE, COUNTED, GOAL_ARG_COUNT, NO_LINE, PALACES_OF } from './seed-goal.constants';

const bitsOf = (positions: readonly number[]): number => positions.reduce((bits, position) => bits | (1 << position), 0);

const armSeedGoal = (goal?: SeedGoal, lines: readonly HintMessageArm[] = []): void => {
  seedGoalState.goal = goal;
  const mod = getModule();
  if (!mod) return;
  mod.ccall('WasmClearSeedGoal', null, [], []);
  setSeedTableActive('goal', goal !== undefined);
  wasmMapSetSwordGoal(goal?.conditions.includes('pedestal') === true);
  if (goal === undefined) return;
  const { conditions, needs, pieces, crystals, pendants, bosses, bossWorld, end, isCounted } = goal;
  const wanted = bitsOf(conditions.map((condition) => GOAL_CONDITIONS.indexOf(condition)));
  const line = lines.find(({ vanillaId }) => vanillaId === GOAL_HAND_IN_LINE)?.messageId ?? NO_LINE;
  mod.ccall('WasmSetSeedGoal', null, Array.from({ length: GOAL_ARG_COUNT }, () => 'number'), [
    wanted, needs, pieces, crystals, pendants, bosses, bitsOf(PALACES_OF[bossWorld]), (end === 'sage' ? AT_SAGE : 0) | (isCounted ? COUNTED : 0), line,
  ]);
  log.randomizer(`[Randomizer] Goal of the seed: ${needs} of ${conditions.join(', ')}`);
};

export { armSeedGoal };
