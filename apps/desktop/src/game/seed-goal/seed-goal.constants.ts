/* @layer bridge-wasm @kind constants */
import type { SeedGoal } from '@rotp/randomizer';

const LIGHT_PALACES = [2, 3, 4, 10] as const;

const DARK_PALACES = [5, 6, 7, 8, 9, 11, 12, 13] as const;

const PALACES_OF: Readonly<Record<SeedGoal['bossWorld'], readonly number[]>> = {
  light: LIGHT_PALACES, dark: DARK_PALACES, all: [...LIGHT_PALACES, ...DARK_PALACES],
};

const NO_LINE = -1;

const GOAL_ARG_COUNT = 9;

const AT_SAGE = 1;

const COUNTED = 2;

export { AT_SAGE, COUNTED, GOAL_ARG_COUNT, NO_LINE, PALACES_OF };
