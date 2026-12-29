/* @layer shared-game @kind constants */
import { msg } from '@drizztdourden08/brock-core/i18n';
import { KEY_SHOP_CHOICES, KEY_SHOP_IDS } from './key-shops.constants';
import { isUniversalKeys } from './is-universal-keys';
import { universalKeyPreview } from './universal-key-preview';
import type { SettingBlock } from '../setting-pattern';
import type { UniversalKeyCommon, UniversalKeyFields } from './universal-keys.type';

const UNIVERSAL_KEY_BLOCK: SettingBlock<UniversalKeyFields, UniversalKeyCommon> = {
  key: 'universal_keys',
  label: msg('randomizer-world:block.universal-keys'),
  help: msg('randomizer-world:block.universal-keys.help'),
  group: 'dungeon-items',
  used: isUniversalKeys,
  places: [{ id: 'game', label: msg('randomizer-world:block.universal-keys') }],
  fields: {},
  common: {
    found: { kind: 'range', label: msg('randomizer-world:block.universal-keys.found'), min: 0, max: 40, start: [15, 15] },
    shops: {
      kind: 'ticks', label: msg('randomizer-world:block.universal-keys.shops'), help: msg('randomizer-world:block.universal-keys.shops.help'),
      of: KEY_SHOP_CHOICES, start: KEY_SHOP_IDS,
    },
    price: { kind: 'range', label: msg('randomizer-world:block.universal-keys.price'), min: 0, max: 500, step: 10, start: [100, 100] },
    big_skeleton: {
      kind: 'switch', label: msg('randomizer-world:block.dungeon-keys.big-skeleton'), help: msg('randomizer-world:block.universal-keys.big-skeleton.help'),
      start: false,
    },
  },
  presets: [
    {
      id: 'usual', label: msg('randomizer-world:block.universal-keys.preset.usual'), help: msg('randomizer-world:block.universal-keys.preset.usual.help'),
    },
    {
      id: 'plenty', label: msg('randomizer-world:block.universal-keys.preset.plenty'), help: msg('randomizer-world:block.universal-keys.preset.plenty.help'),
      common: { found: [30, 30], price: [20, 50] },
    },
    {
      id: 'scarce', label: msg('randomizer-world:block.universal-keys.preset.scarce'), help: msg('randomizer-world:block.universal-keys.preset.scarce.help'),
      common: { found: [0, 5], price: [150, 300], shops: ['kakariko-shop', 'village-of-outcasts-shop'] },
    },
  ],
  preview: universalKeyPreview,
};

export { UNIVERSAL_KEY_BLOCK };
