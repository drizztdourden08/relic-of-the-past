/* @layer shared-game @kind types */
import type { GroveGames } from '../grove';
import type { MinigameSettings } from '../minigames/settings';

interface SeedTwists {
  fluteDigSpot?: number;
  fourSwordPalace?: boolean;
  groveGames?: GroveGames;
  /** Only when the seed changes one of the minigames. */
  minigames?: MinigameSettings;
  hideMedallionSigns?: boolean;
}

export type { SeedTwists };
