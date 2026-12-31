/* @layer bridge-wasm @kind logic */
import { logSeedSecret } from '@app/game/race/log-seed-secret';
import { getModule, setMazeField } from '@rotp/game-core';
import type { MazeOfSeed } from '@rotp/randomizer';
import { seedRefusals } from '../seed-refusals';
import { log } from '../../log-bus';
import { setSeedTableActive } from '../item-power';

const setMazeRace = (maze: MazeOfSeed): void => {
  const mod = getModule();
  if (!mod) {
    log.error('[Randomizer] setMazeRace called with no active module');
    return;
  }
  const accepted = setMazeField(mod, maze);
  setSeedTableActive('maze', accepted);
  if (accepted) logSeedSecret(`[Randomizer] Maze Race armed: ${maze.wayCells} cells to the goal, clock ${maze.clockSteps}`);
  else {
    log.error('[Randomizer] Maze Race refused: the core did not take the maze');
    seedRefusals.note('maze');
  }
};

export { setMazeRace };
