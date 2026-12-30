/* @layer shared-game @kind constants */
import { msg } from '@drizztdourden08/brock-core/i18n';
import { DUNGEON_KEY_PLACES, DUNGEON_KEY_SETTING_PLACES } from '../dungeon-keys/dungeon-key-places.constants';
import { SHARED_PLACE } from '../setting-pattern';
import type { SettingPlace } from '../setting-pattern';

const ENEMY_AREAS: readonly SettingPlace[] = [
  { id: 'light-world', label: msg('randomizer-world:block.bushes.light-world') },
  { id: 'dark-world', label: msg('randomizer-world:block.bushes.dark-world') },
  { id: 'caves', label: msg('randomizer-world:block.enemies.caves') },
  ...DUNGEON_KEY_SETTING_PLACES,
];

const AREA_OF_ROOMS: ReadonlyMap<string, string> = new Map([
  ['light-world', 'light-world'], ['dark-world', 'dark-world'], ['cave', 'caves'],
  ...DUNGEON_KEY_PLACES.map(([id, dungeon]): [string, string] => [dungeon, id]),
]);

const EVERYWHERE: SettingPlace = { id: SHARED_PLACE.id, label: msg('randomizer-world:block.enemies.everywhere') };

const OUTDOORS = 0x1000;

export { AREA_OF_ROOMS, ENEMY_AREAS, EVERYWHERE, OUTDOORS };
