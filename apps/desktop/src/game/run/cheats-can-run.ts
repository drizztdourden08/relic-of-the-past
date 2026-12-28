/* @layer bridge-wasm @kind logic */
import type { GameSettings } from '@rotp/features';
import { cheatsPermitted } from '@rotp/game-core';

const cheatsCanRun = (settings: GameSettings): boolean => cheatsPermitted(settings) && !settings.vanillaSafe;

export { cheatsCanRun };
