/* @layer shared-game @kind types */
import type { LogicTrickId } from '../tricks/trick-logic.type';
import type { GroveGames } from '../grove';
import type { MinigameSettings } from '../minigames/settings';
import type { SeedBushes } from '../bushes';
import type { SeedEntrances } from '../entrances';
import type { SellerTermsView } from '../sellers';
import type { SeedTellers } from '../tellers';
import type { UniversalKeys } from '../universal-keys';

interface SeedTwists {
  fluteDigSpot?: number;
  fourSwordPalace?: boolean;
  groveGames?: GroveGames;
  minigames?: MinigameSettings;
  hideMedallionSigns?: boolean;
  openStart?: boolean;
  bushes?: SeedBushes;
  entrances?: SeedEntrances;
  sellers?: SellerTermsView;
  tricks?: readonly LogicTrickId[];
  tellers?: SeedTellers;
  universalKeys?: UniversalKeys;
}

export type { SeedTwists };
