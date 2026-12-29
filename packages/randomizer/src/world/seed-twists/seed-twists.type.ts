/* @layer shared-game @kind types */
import type { GroveGames } from '../grove';
import type { MinigameSettings } from '../minigames/settings';

interface SeedTwists {
  fluteDigSpot?: number;
  fourSwordPalace?: boolean;
  groveGames?: GroveGames;
  minigames?: MinigameSettings;
  hideMedallionSigns?: boolean;
}

export type { SeedTwists };
