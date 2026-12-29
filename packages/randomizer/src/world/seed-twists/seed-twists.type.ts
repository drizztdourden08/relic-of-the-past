/* @layer shared-game @kind types */
import type { DiggingGameRules } from '../digging-game';
import type { GroveGames } from '../grove';

interface SeedTwists {
  fluteDigSpot?: number;
  diggingGame?: DiggingGameRules;
  fourSwordPalace?: boolean;
  groveGames?: GroveGames;
}

export type { SeedTwists };
