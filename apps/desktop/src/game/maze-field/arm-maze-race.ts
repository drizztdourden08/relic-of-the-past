/* @layer bridge-wasm @kind logic */
import { mazeOfSeed } from '@rotp/randomizer';
import type { Placement } from '@rotp/randomizer';
import { clearMazeRace } from './clear-maze-race';
import { setMazeRace } from './set-maze-race';

const armMazeRace = ({ seed, maze }: Pick<Placement, 'seed' | 'maze'>): void => {
  if (maze === undefined) clearMazeRace();
  else setMazeRace(mazeOfSeed(seed, maze));
};

export { armMazeRace };
