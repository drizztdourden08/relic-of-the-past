/* @layer renderer-components @kind constants */
import type { MessageKey } from '@drizztdourden08/brock-core/i18n';
import type { DungeonPart, FlagPart } from './DungeonsTab.type';

const DUNGEONS_TAB_ID = 'dungeons';

const DUNGEONS_TAB_ORDER = 2;

const MAX_SMALL_KEYS = 99;

const MAP_AND_COMPASS: readonly DungeonPart[] = ['map', 'compass'];

const BIG_KEY: readonly DungeonPart[] = ['big-key'];

const FLAG_PARTS: readonly FlagPart[] = [
  { part: 'big-key', item: 'bigKey', labelKey: 'save-studio-dungeons:column.big-key' },
  { part: 'map', item: 'map', labelKey: 'save-studio-dungeons:column.map' },
  { part: 'compass', item: 'compass', labelKey: 'save-studio-dungeons:column.compass' },
];

const COMPLETE_UP_TO_KEY: MessageKey = 'save-studio-dungeons:change.complete-up-to';

const RESET_ALL_KEY: MessageKey = 'save-studio-dungeons:change.reset-all';

const MAPS_KEY: MessageKey = 'save-studio-dungeons:change.maps-compasses';

const BIG_KEYS_KEY: MessageKey = 'save-studio-dungeons:change.big-keys';

const BOSS_ON_KEY: MessageKey = 'save-studio-dungeons:change.boss-on';

const BOSS_OFF_KEY: MessageKey = 'save-studio-dungeons:change.boss-off';

const CRYSTAL_KEY: MessageKey = 'game-labels:inv.name.crystal';

export {
  BIG_KEY, BIG_KEYS_KEY, BOSS_OFF_KEY, BOSS_ON_KEY, COMPLETE_UP_TO_KEY, CRYSTAL_KEY, DUNGEONS_TAB_ID, DUNGEONS_TAB_ORDER, FLAG_PARTS,
  MAPS_KEY, MAP_AND_COMPASS, MAX_SMALL_KEYS, RESET_ALL_KEY,
};
