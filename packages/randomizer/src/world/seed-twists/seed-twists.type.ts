/* @layer shared-game @kind types */
import type { LogicTrickId } from '../tricks/trick-logic.type';
import type { GroveGames } from '../grove';
import type { MinigameSettings } from '../minigames/settings';
import type { SeedBushes } from '../bushes';
import type { SeedPots } from '../pots';
import type { SeedGoal } from '../goal';
import type { SeedDrops } from '../drops';
import type { EnemyNumbers } from '../enemy-numbers';
import type { SeedEnemies } from '../enemy-shuffle';
import type { SellerTermsView } from '../sellers';
import type { Flying } from '../flying';
import type { SeedTellers } from '../tellers';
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
  pots?: SeedPots;
  sellers?: SellerTermsView;
  tricks?: readonly LogicTrickId[];
  tellers?: SeedTellers;
  universalKeys?: UniversalKeys;
  goal?: SeedGoal;
  enemyNumbers?: EnemyNumbers;
  enemies?: SeedEnemies;
  drops?: SeedDrops;
  thieves?: SeedThieves;
  flying?: Flying;
}

export type { SeedTwists };
