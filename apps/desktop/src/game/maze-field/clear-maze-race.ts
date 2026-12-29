/* @layer bridge-wasm @kind logic */
import { clearMazeField, getModule } from '@rotp/game-core';
import { log } from '../../log-bus';
import { setSeedTableActive } from '../item-power';

const clearMazeRace = (): void => {
  const mod = getModule();
  if (!mod) return;
  clearMazeField(mod);
  setSeedTableActive('maze', false);
  log.randomizer('[Randomizer] Maze Race: original maze');
};

export { clearMazeRace };
