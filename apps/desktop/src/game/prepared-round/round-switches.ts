/* @layer bridge-wasm @kind logic */
import type { OpenWorldSwitch } from '@rotp/game-core';
import { ALWAYS_OPEN, ENEMY_SWITCHES } from './prepared-round.constants';
import type { RoundWorldRules } from './prepared-round.type';

const roundSwitches = ({ enemies, flyInBothWorlds }: RoundWorldRules): OpenWorldSwitch[] => [
  ...ALWAYS_OPEN, ...ENEMY_SWITCHES[enemies], ...(flyInBothWorlds ? ['darkFlute' as const] : []),
];

export { roundSwitches };
