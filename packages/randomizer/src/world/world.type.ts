/* @layer shared-game @kind types */
import type { LogicTrickId } from './tricks/trick-logic.type';
import type {
  ItemRule as WorldItemRule, SeedValue, World as BaseWorld,
} from '@drizztdourden08/brock-randomizer/world';
import type { CheckId, RegionId } from '@rotp/game-data';
import type { WorldDungeon, WorldEvent, WorldLocation, Region } from './region.type';
import type { ItemKey } from './item-ids';
import type { LocationKey } from './location-key.type';
import type { MinigameWorld } from './minigames/world-part';
import type { BossSpots } from './boss-spots/boss-spots.type';
import type { DungeonKeySetting } from './dungeon-keys/dungeon-keys.type';
import type { ElsewhereDungeons } from './elsewhere';
import type { SellerTermsView } from './sellers';
import type { EnemyNumbers } from './enemy-numbers';
import type { Flying } from './flying';
import type { UniversalKeys } from './universal-keys';
import type { OneHit } from './one-hit';
import type { SeedTraps } from './traps';
import type { StartGear } from './start-of-game';
import type { MedallionPair } from './medallions/medallion-pair.type';
import type { ActToken } from './events/event-gate.type';
import type { AccessibilityMode } from './accessibility/accessibility.type';
import type { DungeonItemSetting } from './dungeon-items/dungeon-item.type';
import type { CollectionState } from './collection-state.type';
import type { CapacityProfile } from './capacity/capacity-profile.type';
import type { DarkRoomSetting, ItemPowerSetting } from '@rotp/game-core';
import type { DifficultySetting } from './difficulty/difficulty.type';
import type { StoryGateSetting } from './story-gates/story-gate.type';
import type { PondDemandView } from './pond/pond-ask.type';
import type { PondProfiles } from './pond/pond-profiles.type';
import type { ProgressiveModeSetting, ProgressiveSetting } from './progressive/progressive.type';
import type { RetroBowSetting } from './retro/retro.type';
import type { ShopScope } from './shops/shop-scope.type';
import type { ShopPriceView } from './shops/shop-price.type';
import type { RuleNode } from './rules/rule-node.type';
import type { RotpKeys } from './rotp-keys.type';

type Rule = ((state: CollectionState) => boolean) & { readonly node: RuleNode };

type ItemRule = WorldItemRule<RotpKeys>;

type AlwaysAllowRule = (state: CollectionState, item: ItemKey) => boolean;

interface WorldOptions {
  keyDropShuffle: boolean;
  includeNpcChecks?: boolean;
  includeWorldItems?: boolean;
  capacity?: CapacityProfile;
  capacityProgressive?: boolean;
  shops?: ShopScope;
  shopPrices?: ShopPriceView;
  ponds?: PondProfiles;
  pondLocations: readonly LocationKey[];
  pondPrizeLocations: readonly LocationKey[];
  pondPairAsPrizes?: readonly LocationKey[];
  lockedPondGrants?: ReadonlyMap<LocationKey, ItemKey>;
  pondDemands?: PondDemandView;
  darkRooms?: DarkRoomSetting;
  storyGates?: StoryGateSetting;
  progressiveTiers?: ProgressiveSetting;
  progressiveModes?: ProgressiveModeSetting;
  difficulty?: DifficultySetting;
  retroBow?: RetroBowSetting;
  itemPower?: ItemPowerSetting;
  unlitEscapeExempt?: boolean;
  fourSwordPalace?: boolean;
  minigames?: MinigameWorld;
  dungeonItems?: DungeonItemSetting;
  dungeonKeys?: DungeonKeySetting;
  startItems?: readonly ItemKey[];
  accessibility?: AccessibilityMode;
  openStart?: boolean;
  startGear?: StartGear;
  bossSpots?: BossSpots;
  sellers?: SellerTermsView;
  universalKeys?: UniversalKeys | undefined;
  enemyNumbers?: EnemyNumbers | undefined;
  elsewhere?: ElsewhereDungeons | undefined;
  flying?: Flying | undefined;
  oneHit?: OneHit | undefined;
  traps?: SeedTraps | undefined;
  actTokens?: ReadonlySet<ActToken>;
  medallions: MedallionPair;
  tricks?: readonly LogicTrickId[];
}

interface RotpWorld extends BaseWorld<RotpKeys> {
  regions: ReadonlyMap<RegionId, Region>;
  locationsByKey: ReadonlyMap<LocationKey, WorldLocation>;
  eventsByKey: ReadonlyMap<CheckId, WorldEvent>;
  dungeons: ReadonlyMap<string, WorldDungeon>;
  options: WorldOptions;
  rules: Map<string, Rule>;
  locationRules: Map<LocationKey, Rule>;
  eventRules: Map<CheckId, Rule>;
  alwaysAllow: Map<LocationKey, AlwaysAllowRule>;
  getRule(name: string): Rule | undefined;
  getLocationRule(key: LocationKey): Rule | undefined;
  getEventRule(key: CheckId): Rule | undefined;
  isBeaten(state: CollectionState): boolean;
}

type World = RotpWorld;

export type { Rule, ItemRule, AlwaysAllowRule, SeedValue, WorldOptions, RotpWorld, World };
