/* @layer shared-game @kind types */
import type { DiggingGameRules } from '../digging-game';
import type { MazeSettings } from '../minigames/maze';

interface SeedTwists {
  fluteDigSpot?: number;
  diggingGame?: DiggingGameRules;
  fourSwordPalace?: boolean;
  maze?: MazeSettings;
}

export type { SeedTwists };
