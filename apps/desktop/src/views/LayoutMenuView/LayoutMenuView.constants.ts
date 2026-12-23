/* @layer renderer-hud @kind constants */
import type { HudHeroPose } from '@rotp/hud';
import type { GameSnapshot, MenuEngine } from './LayoutMenuView.type';

const HERO_ACTIONS: readonly { pose: HudHeroPose; action: number; frame: number }[] = [
  { pose: 'stand', action: 0x00, frame: 0 },
  { pose: 'walk', action: 0x00, frame: 1 },
  { pose: 'swing', action: 0x02, frame: 0 },
  { pose: 'use', action: 0x06, frame: 0 },
];

const HERO_FACING = 1;

const NOTHING_DRAWN: Omit<MenuEngine, 'send'> = { placed: [], focus: null, numbers: {} };

const NOT_TAKEN: GameSnapshot = { url: null, taken: false };

const HIDDEN_SCALE = 0.96;

const SLOW_STEP_MS = 100;

export { HERO_ACTIONS, HERO_FACING, HIDDEN_SCALE, NOTHING_DRAWN, NOT_TAKEN, SLOW_STEP_MS };
