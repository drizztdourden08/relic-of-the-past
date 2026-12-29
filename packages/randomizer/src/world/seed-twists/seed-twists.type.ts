/* @layer shared-game @kind types */
import type { GroveGames } from '../grove';
import type { MinigameSettings } from '../minigames/settings';
import type { SeedBushes } from '../bushes';
import type { SeedGoal } from '../goal';
import type { SellerTermsView } from '../sellers';
import type { UniversalKeys } from '../universal-keys';

interface SeedTwists {
  fluteDigSpot?: number;
  fourSwordPalace?: boolean;
  groveGames?: GroveGames;
  minigames?: MinigameSettings;
  hideMedallionSigns?: boolean;
  openStart?: boolean;
  bushes?: SeedBushes;
  sellers?: SellerTermsView;
  universalKeys?: UniversalKeys;
  goal?: SeedGoal;
}

export type { SeedTwists };
