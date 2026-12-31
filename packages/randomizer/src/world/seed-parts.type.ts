/* @layer shared-game @kind types */
import type { SeedEntrances } from './entrances';
import type { SeedArenas } from './boss-arenas';
import type { SeedBushes } from './bushes';
import type { BossSpots } from './boss-spots/boss-spots.type';
import type { DungeonKeySetting } from './dungeon-keys/dungeon-keys.type';
import type { ElsewhereDungeons } from './elsewhere';
import type { EnemyNumbers } from './enemy-numbers';
import type { Flying } from './flying';
import type { SeedGba } from './gba';
import type { GoalPieces, SeedGoal } from './goal';
import type { ItemKey } from './item-ids';
import type { MinigameWorld } from './minigames/world-part';
import type { OneHit } from './one-hit';
import type { SellerTermsView } from './sellers';
import type { StartGear } from './start-of-game';
import type { SeedTraps } from './traps';
import type { LogicTrickId } from './tricks/trick-logic.type';
import type { UniversalKeys } from './universal-keys';

interface SeedParts {
  entrances?: SeedEntrances | undefined;
  minigames?: MinigameWorld;
  dungeonKeys?: DungeonKeySetting;
  startItems?: readonly ItemKey[];
  pricesAskHeld?: boolean | undefined;
  bottledFindsAreFree?: boolean;
  bushes?: SeedBushes | undefined;
  openStart?: boolean;
  startGear?: StartGear;
  bossArenas?: SeedArenas | undefined;
  bossSpots?: BossSpots;
  sellers?: SellerTermsView;
  universalKeys?: UniversalKeys | undefined;
  goal?: SeedGoal | undefined;
  goalPieces?: GoalPieces | undefined;
  enemyNumbers?: EnemyNumbers | undefined;
  elsewhere?: ElsewhereDungeons | undefined;
  flying?: Flying | undefined;
  gba?: SeedGba | undefined;
  oneHit?: OneHit | undefined;
  traps?: SeedTraps | undefined;
  tricks?: readonly LogicTrickId[];
}

export type { SeedParts };
