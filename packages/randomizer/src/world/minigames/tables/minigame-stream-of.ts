/* @layer shared-game @kind logic */
import { createRng } from '../../../rng';
import type { Rng } from '../../../rng';
import type { MinigameId } from '../minigame.type';

const minigameStreamOf = (seed: string, game: MinigameId, part: 'results' | 'prices'): Rng =>
  createRng(`${seed}:minigame:${game}:${part}`);

export { minigameStreamOf };
