/* @layer shared-game @kind constants */
import { msg } from '@drizztdourden08/brock-core/i18n';
import { dungeonNameText } from '../display-names/dungeon-name-text';
import { DUNGEON_KEY_SETTING_PLACES } from '../dungeon-keys/dungeon-key-places.constants';
import { PALACE_DUNGEON } from '../four-sword-palace/four-sword-palace.constants';
import type { SettingPlace } from '../setting-pattern';

const POT_PLACES: readonly SettingPlace[] = [
  ...DUNGEON_KEY_SETTING_PLACES,
  { id: 'four-sword-palace', get label() { return dungeonNameText(PALACE_DUNGEON); } },
  { id: 'caves', label: msg('randomizer-world:block.pots.caves') },
];

const SEED_SPAN = 0x7fffffff;

export { POT_PLACES, SEED_SPAN };
