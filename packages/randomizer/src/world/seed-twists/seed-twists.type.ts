/* @layer shared-game @kind types */
import type { GroveGames } from '../grove';
import type { MinigameSettings } from '../minigames/settings';
import type { SeedBushes } from '../bushes';
import type { SeedDrops } from '../drops';
import type { EnemyNumbers } from '../enemy-numbers';
import type { SellerTermsView } from '../sellers';
import type { SeedThieves } from '../thieves';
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
  enemyNumbers?: EnemyNumbers;
  drops?: SeedDrops;
  thieves?: SeedThieves;
}

export type { SeedTwists };
