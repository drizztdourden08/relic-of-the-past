/* @layer bridge-wasm @kind logic */
import { mazeOfSeed } from '@rotp/randomizer';
import type { Placement } from '@rotp/randomizer';
import { clearMazeRace } from './clear-maze-race';
import { setMazeRace } from './set-maze-race';

const armMazeRace = ({ seed, minigames }: Pick<Placement, 'seed' | 'minigames'>): void => {
  const maze = minigames?.maze;
  if (maze === undefined) clearMazeRace();
  else setMazeRace(mazeOfSeed(seed, maze));
};

export { armMazeRace };
