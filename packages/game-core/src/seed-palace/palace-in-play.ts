/* @layer bridge-wasm @kind logic */
import { extraDungeonOn } from '@rotp/features';
import type { GameSettings } from '@rotp/features';
import { seedPalaceState } from './seed-palace-state';

const palaceInPlay = (settings: Pick<GameSettings, 'extraDungeon' | 'vanillaSafe'>): boolean =>
  extraDungeonOn(settings) || (seedPalaceState.isHeld && !settings.vanillaSafe);

export { palaceInPlay };
