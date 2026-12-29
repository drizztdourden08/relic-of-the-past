/* @layer renderer-lib @kind types */
import type { AccessibilityMode, CapacityBonusSetting, CapacityProfile, DifficultySetting, DungeonItemMode, HintsMode, ProgressiveModeSetting, ProgressiveSetting, RetroBowSetting, OptionValue, PondProfiles, ShopScope, StoryGateSetting } from '@rotp/randomizer';
import type { ItemPowerSetting } from '@rotp/game-core';

interface RandomizerOptionChoices {
  keyDropShuffle: boolean;
  deathLink: boolean;
  includeNpcChecks: boolean;
  includeWorldItems: boolean;
  bigKeyShuffle: DungeonItemMode;
  smallKeyShuffle: DungeonItemMode;
  compassShuffle: DungeonItemMode;
  mapShuffle: DungeonItemMode;
  shops: ShopScope;
  shopPrices: Readonly<Record<string, OptionValue>>;
  shufflePrizes: boolean;
  fluteDigSpot: boolean;
  hints: HintsMode;
  diggingGame: boolean;
  fourSwordPalace: boolean;
  capacityEnabled: boolean;
  capacity: CapacityProfile;
  capacityProgressive: boolean;
  capacityBonus: CapacityBonusSetting;
  ponds: PondProfiles;
  pondShare?: boolean;
  progressiveTiers: ProgressiveSetting;
  progressiveModes: ProgressiveModeSetting;
  retroBow: RetroBowSetting;
  difficulty: DifficultySetting;
  itemPower: ItemPowerSetting;
  storyGates: StoryGateSetting;
  accessibility: AccessibilityMode;
  darkRoomLightRequired: boolean;
  darkRoomLightLamp: boolean;
  darkRoomLightFireRod: boolean;
  darkRoomLightBombos: boolean;
  darkRoomLightRedCane: boolean;
  settingBlocks: Readonly<Record<string, OptionValue>>;
}

type ChoiceField = Exclude<
  keyof RandomizerOptionChoices,
  'capacity' | 'capacityBonus' | 'capacityEnabled' | 'capacityProgressive' | 'difficulty' | 'itemPower' | 'ponds'
  | 'pondShare' | 'progressiveTiers' | 'progressiveModes' | 'retroBow' | 'settingBlocks' | 'shopPrices' | 'shops' | 'storyGates'
>;

export type { ChoiceField, RandomizerOptionChoices };
