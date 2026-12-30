/* @layer renderer-hud @kind constants */
import type { DeviceFamily } from '@rotp/game-data';
import { DEFAULT_LAYOUT, withPalette } from '@rotp/hud';
import type { HudLayout } from '@rotp/hud';
import { onlyNode } from './behavior/only-node';

const CLUSTER_FADE = 'opacity 250ms ease-out';

const FAMILY_PREFIXES: readonly (readonly [string, DeviceFamily])[] = [
  ['switch-', 'nintendo'],
  ['xbox-', 'xbox'],
  ['ps-', 'playstation'],
  ['gc-', 'nintendo'],
];

const REVEAL_MS = 2000;

const CANVAS_ID = 'canvas';

const HEALTH_PER_HEART = 8;
const SILVER_ARROW_TIER = 3;

const EXTRA_ARMOR_RECHECK_MS = 250;

const GOAL_COUNT_LAYOUT: HudLayout = withPalette({ ...DEFAULT_LAYOUT, screen: onlyNode(DEFAULT_LAYOUT.screen, 'goal-row') });

export {
  CANVAS_ID, CLUSTER_FADE, EXTRA_ARMOR_RECHECK_MS, FAMILY_PREFIXES, GOAL_COUNT_LAYOUT, HEALTH_PER_HEART, REVEAL_MS,
  SILVER_ARROW_TIER,
};
