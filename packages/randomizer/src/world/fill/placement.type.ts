/* @layer shared-game @kind types */
import type { ToldKind } from '@rotp/game-data';
import type { ItemKey } from '../item-ids';
import type { LocationKey } from '../location-key';
import type { StartGear } from '../start-of-game';
import type { MedallionPair } from '../medallions/medallion-pair.type';
import type { AccessibilityMode } from '../accessibility/accessibility.type';
import type { DarkRoomSetting, ItemPowerSetting } from '@rotp/game-core';
import type { StoryGateSetting } from '../story-gates/story-gate.type';
import type { DungeonItemSetting } from '../dungeon-items/dungeon-item.type';
import type { PlacementSphere } from './fill.type';
import type { CapacityPoolCounts, CapacityProfile } from '../capacity/capacity-profile.type';
import type { CapacityBonusSetting } from '../capacity/bonus/capacity-bonus.type';
import type { PondDemandView } from '../pond/pond-ask.type';
import type { PondProfiles } from '../pond/pond-profiles.type';
import type { SeedTwists } from '../seed-twists';
import type { ProgressiveModeSetting, ProgressiveSetting } from '../progressive/progressive.type';
import type { RetroBowSetting } from '../retro/retro.type';
import type { ShopScope } from '../shops/shop-scope.type';
import type { ShopPriceView } from '../shops/shop-price.type';
import type { TelepathicHint } from '../telepathic-hints/telepathic-hints.type';

interface PlacementStats {
  attempts: number;
  keyDropShuffle: boolean;
  includeNpcChecks: boolean;
  includeWorldItems: boolean;
  shufflePrizes: boolean;
  keptLocations?: readonly LocationKey[];
  npcDeliverableCount: number;
  worldDeliverableCount: number;
  capacityDeliverableCount: number;
  capacity: CapacityProfile;
  capacityProgressive: boolean;
  capacityBonus: CapacityBonusSetting;
  capacityCounts: CapacityPoolCounts;
  shops: ShopScope;
  ponds: PondProfiles;
  progressiveTiers: ProgressiveSetting;
  progressiveModes: ProgressiveModeSetting;
  retroBow: RetroBowSetting;
  itemPower: ItemPowerSetting;
  darkRooms: DarkRoomSetting;
  storyGates: StoryGateSetting;
  pondPrizeCount: number;
  pondSlotsFollowMode: boolean;
  dungeonItems: DungeonItemSetting;
  accessibility: AccessibilityMode;
  locationCount: number;
  sphereCount: number;
}

interface Placement extends SeedTwists {
  seed: string;
  medallions: MedallionPair;
  locations: Record<LocationKey, ItemKey>;
  shopPrices: ShopPriceView;
  pondDemands: PondDemandView;
  ownItems?: readonly ItemKey[];
  startItems?: readonly ItemKey[];
  startGear?: StartGear;
  telepathicHints?: readonly TelepathicHint[];
  foreignKinds?: Readonly<Partial<Record<LocationKey, ToldKind>>>;
  spheres: PlacementSphere[];
  stats: PlacementStats;
}

export type { Placement, PlacementStats };
