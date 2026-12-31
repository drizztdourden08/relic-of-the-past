/* @layer shared-game @kind types */
import type { MinigameId } from '../../world/minigames/minigame.type';

interface MinigameRound {
  game: MinigameId;
  chests: number;
  seconds: number;
  shots: number;
  wins: number;
}

export type { MinigameRound };
