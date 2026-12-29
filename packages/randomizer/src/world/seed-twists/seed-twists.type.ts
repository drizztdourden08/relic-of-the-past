/* @layer shared-game @kind types */
import type { MinigameSettings } from '../minigames/settings';
import type { SellerTermsView } from '../sellers';

interface SeedTwists {
  fluteDigSpot?: number;
  fourSwordPalace?: boolean;
  minigames?: MinigameSettings;
  hideMedallionSigns?: boolean;
  sellers?: SellerTermsView;
  tricks?: readonly string[];
}

export type { SeedTwists };
