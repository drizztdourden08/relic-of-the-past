/* @layer renderer-components @kind constants */
import { DEFAULT_CAPACITY_BONUS, DEFAULT_CAPACITY_PROFILE, DEFAULT_POND_PROFILES, defaultShopScope, DEFAULT_DARK_ROOM_SETTING, defaultDifficulty, DEFAULT_ITEM_POWER, defaultProgressiveSetting, defaultProgressiveModes, defaultRetroBow, DEFAULT_ACCESSIBILITY, INCLUDE_NPC_CHECKS_KEY, INCLUDE_WORLD_ITEMS_KEY, DEFAULT_DUNGEON_ITEM_SETTING, DEFAULT_STORY_GATES, DEATH_LINK_KEY, DEFAULT_HINTS, DIGGING_GAME_KEY, FLUTE_DIG_SPOT_KEY, FOUR_SWORD_PALACE_KEY } from '@rotp/randomizer';
import { msg } from '@drizztdourden08/brock-core/i18n';
import { EMPTY_LOBBY_DRAFT } from '@app/hooks/randomizer/lobby-setup';
import { settingBlockValuesOf } from '@app/hooks/randomizer/setting-block-choices';
import { baselineSwitch } from './baseline-switch';
import type { RandomizerFormState } from './build-randomizer-config.type';

const EMPTY_RANDOMIZER_FORM: RandomizerFormState = {
  enabled: false, seed: '', mode: 'local',
  lobby: EMPTY_LOBBY_DRAFT, lobbyCheck: { kind: 'idle' },
  keyDropShuffle: baselineSwitch('key_drop_shuffle'),
  deathLink: baselineSwitch(DEATH_LINK_KEY),
  includeNpcChecks: baselineSwitch(INCLUDE_NPC_CHECKS_KEY),
  includeWorldItems: baselineSwitch(INCLUDE_WORLD_ITEMS_KEY),
  shufflePrizes: baselineSwitch('dungeon_prize_shuffle'),
  fluteDigSpot: baselineSwitch(FLUTE_DIG_SPOT_KEY),
  diggingGame: baselineSwitch(DIGGING_GAME_KEY),
  fourSwordPalace: baselineSwitch(FOUR_SWORD_PALACE_KEY),
  hints: DEFAULT_HINTS,
  bigKeyShuffle: DEFAULT_DUNGEON_ITEM_SETTING.bigKey,
  smallKeyShuffle: DEFAULT_DUNGEON_ITEM_SETTING.smallKey,
  compassShuffle: DEFAULT_DUNGEON_ITEM_SETTING.compass,
  mapShuffle: DEFAULT_DUNGEON_ITEM_SETTING.map,
  shops: defaultShopScope(), shopPrices: {},
  capacityEnabled: true,
  capacity: DEFAULT_CAPACITY_PROFILE,
  capacityProgressive: true,
  capacityBonus: DEFAULT_CAPACITY_BONUS,
  ponds: DEFAULT_POND_PROFILES,
  progressiveTiers: defaultProgressiveSetting(),
  progressiveModes: defaultProgressiveModes(),
  retroBow: defaultRetroBow(),
  itemPower: DEFAULT_ITEM_POWER,
  storyGates: DEFAULT_STORY_GATES,
  difficulty: defaultDifficulty(),
  accessibility: DEFAULT_ACCESSIBILITY,
  darkRoomLightRequired: DEFAULT_DARK_ROOM_SETTING.requireLight,
  darkRoomLightLamp: DEFAULT_DARK_ROOM_SETTING.lights.lamp,
  darkRoomLightFireRod: DEFAULT_DARK_ROOM_SETTING.lights.fireRod,
  darkRoomLightBombos: DEFAULT_DARK_ROOM_SETTING.lights.bombos,
  darkRoomLightRedCane: DEFAULT_DARK_ROOM_SETTING.lights.redCane,
  settingBlocks: settingBlockValuesOf({}),
};

const NO_LOBBY_MESSAGE = msg('data-manager:build-randomizer-config.no-lobby');

export { EMPTY_RANDOMIZER_FORM, NO_LOBBY_MESSAGE };
