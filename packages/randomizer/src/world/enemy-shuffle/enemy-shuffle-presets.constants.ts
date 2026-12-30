/* @layer shared-game @kind constants */
import { msg } from '@drizztdourden08/brock-core/i18n';
import { ORIGINAL_PRESET } from '../setting-blocks/setting-words.constants';
import { ENEMY_WAY, ROOM_WAY } from './enemy-choices.constants';
import type { SettingPreset } from '../setting-pattern';

const ENEMY_SHUFFLE_PRESETS: readonly SettingPreset[] = [
  ORIGINAL_PRESET,
  {
    id: 'strangers', label: msg('randomizer-world:block.enemies.preset.strangers'),
    help: msg('randomizer-world:block.enemies.preset.strangers.help'), place: { way: ENEMY_WAY.fit, share: [25, 25] },
  },
  {
    id: 'mixed', label: msg('randomizer-world:block.enemies.preset.mixed'),
    help: msg('randomizer-world:block.enemies.preset.mixed.help'), place: { way: ENEMY_WAY.fit, share: [100, 100] },
  },
  {
    id: 'packs', label: msg('randomizer-world:block.enemies.preset.packs'),
    help: msg('randomizer-world:block.enemies.preset.packs.help'),
    place: { way: ENEMY_WAY.fit, share: [100, 100], room: ROOM_WAY.one },
  },
  {
    id: 'heavy', label: msg('randomizer-world:block.enemies.preset.heavy'),
    help: msg('randomizer-world:block.enemies.preset.heavy.help'),
    place: { way: ENEMY_WAY.fit, share: [100, 100] },
    common: { often: { small: 10, flying: 10, soldiers: 40, large: 40 }, keys: true },
  },
];

export { ENEMY_SHUFFLE_PRESETS };
