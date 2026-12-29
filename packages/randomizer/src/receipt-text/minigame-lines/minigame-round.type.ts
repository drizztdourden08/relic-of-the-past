/* @layer shared-game @kind types */
import type { MinigameId } from '../../world/minigames/minigame.type';

/** What one round of a game gives. A game reads only its own number. */
interface MinigameRound {
  game: MinigameId;
  chests: number;
  seconds: number;
  shots: number;
}

export type { MinigameRound };
