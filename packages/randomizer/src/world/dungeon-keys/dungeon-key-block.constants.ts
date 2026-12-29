/* @layer shared-game @kind constants */
import { msg } from '@drizztdourden08/brock-core/i18n';
import { ORIGINAL_PRESET } from '../setting-blocks/setting-words.constants';
import { MOST_KEYS_ASKED } from '../small-keys';
import { DUNGEON_KEY_SETTING_PLACES } from './dungeon-key-places.constants';
import { dungeonKeyPreview } from './dungeon-key-preview';
import { isUniversalKeys } from '../universal-keys/is-universal-keys';
import type { SettingBlock } from '../setting-pattern';
import type { DungeonKeyCommon, DungeonKeyFields } from './dungeon-keys.type';

const DUNGEON_KEY_BLOCK: SettingBlock<DungeonKeyFields, DungeonKeyCommon> = {
  key: 'dungeon_keys',
  label: msg('randomizer-world:block.dungeon-keys'),
  help: msg('randomizer-world:block.dungeon-keys.help'),
  group: 'dungeon-items',
  used: (values) => !isUniversalKeys(values),
  places: DUNGEON_KEY_SETTING_PLACES,
  fields: {
    small: {
      kind: 'pick',
      label: msg('randomizer-world:block.dungeon-keys.small'),
      of: [
        { value: 'keys', label: msg('randomizer-world:block.dungeon-keys.small.keys') },
        { value: 'ring', label: msg('randomizer-world:block.dungeon-keys.small.ring') },
      ],
      start: 'keys',
    },
    start: {
      kind: 'number', label: msg('randomizer-world:block.dungeon-keys.start'), min: 0, max: MOST_KEYS_ASKED, start: 0,
      shown: ({ small }) => small === 'keys',
    },
  },
  common: {
    skeleton: {
      kind: 'switch', label: msg('randomizer-world:block.dungeon-keys.skeleton'),
      help: msg('randomizer-world:block.dungeon-keys.skeleton.help'), start: false,
    },
    big_skeleton: {
      kind: 'switch', label: msg('randomizer-world:block.dungeon-keys.big-skeleton'),
      help: msg('randomizer-world:block.dungeon-keys.big-skeleton.help'), start: false,
    },
  },
  presets: [
    ORIGINAL_PRESET,
    {
      id: 'rings',
      label: msg('randomizer-world:block.dungeon-keys.preset.rings'),
      help: msg('randomizer-world:block.dungeon-keys.preset.rings.help'),
      place: { small: 'ring' },
    },
    {
      id: 'skeleton',
      label: msg('randomizer-world:block.dungeon-keys.preset.skeleton'),
      help: msg('randomizer-world:block.dungeon-keys.preset.skeleton.help'),
      common: { skeleton: true, big_skeleton: true },
    },
    {
      id: 'unlocked',
      label: msg('randomizer-world:block.dungeon-keys.preset.unlocked'),
      help: msg('randomizer-world:block.dungeon-keys.preset.unlocked.help'),
      place: { start: MOST_KEYS_ASKED },
    },
  ],
  preview: dungeonKeyPreview,
};

export { DUNGEON_KEY_BLOCK };
