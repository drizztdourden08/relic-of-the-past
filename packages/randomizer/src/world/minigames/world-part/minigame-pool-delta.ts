/* @layer shared-game @kind logic */
import { ORIGINAL_PRIZES } from '../places';
import type { MinigameWorld } from './minigame-world.type';

const minigamePoolDelta = (minigames: MinigameWorld | undefined): number =>
  (minigames === undefined ? 0 : ORIGINAL_PRIZES.length - minigames.present.length);

export { minigamePoolDelta };
