/* @layer shared-game @kind types */
import type { GroveGames } from '../grove';
import type { MinigameSettings } from '../minigames/settings';
import type { SellerTermsView } from '../sellers';

interface SeedTwists {
  fluteDigSpot?: number;
  fourSwordPalace?: boolean;
  groveGames?: GroveGames;
  minigames?: MinigameSettings;
  hideMedallionSigns?: boolean;
  sellers?: SellerTermsView;
}

export type { SeedTwists };
