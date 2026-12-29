/* @layer shared-game @kind types */
import type { MinigameSettings } from '../minigames/settings';
import type { SeedBushes } from '../bushes';
import type { SellerTermsView } from '../sellers';

interface SeedTwists {
  fluteDigSpot?: number;
  fourSwordPalace?: boolean;
  minigames?: MinigameSettings;
  hideMedallionSigns?: boolean;
  openStart?: boolean;
  bushes?: SeedBushes;
  sellers?: SellerTermsView;
}

export type { SeedTwists };
