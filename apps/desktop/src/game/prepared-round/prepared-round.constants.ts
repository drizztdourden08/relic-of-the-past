/* @layer bridge-wasm @kind constants */
import type { OpenWorldSwitch } from '@rotp/game-core';
import type { HideRules } from '@rotp/play-modes';

const ALWAYS_OPEN: readonly OpenWorldSwitch[] = ['doors', 'dam', 'noBarriers', 'floors', 'noLastRoom'];

const ENEMY_SWITCHES: Readonly<Record<HideRules['enemies'], readonly OpenWorldSwitch[]>> = {
  none: ['noEnemies', 'noHarm'],
  harmless: ['noHarm'],
  normal: [],
};

const ROUND_SLOT = 0;

export { ALWAYS_OPEN, ENEMY_SWITCHES, ROUND_SLOT };
