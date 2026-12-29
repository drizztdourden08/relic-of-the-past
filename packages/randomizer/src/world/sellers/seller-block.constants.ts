/* @layer shared-game @kind constants */
import { msg } from '@drizztdourden08/brock-core/i18n';
import { ORIGINAL_PRESET, WAY } from '../setting-blocks/setting-words.constants';
import { SELLER_PRICE_RANGE, SELLER_SETTING_PLACES } from './seller-places.constants';
import { sellerPreview } from './seller-preview';
import type { SettingBlock } from '../setting-pattern';
import type { SellerCommon, SellerFields } from './seller.type';

const SELLER_BLOCK: SettingBlock<SellerFields, SellerCommon> = {
  key: 'sellers',
  label: msg('randomizer-world:block.sellers'),
  help: msg('randomizer-world:block.sellers.help'),
  group: 'shops',
  places: SELLER_SETTING_PLACES,
  fields: {
    says: {
      kind: 'pick',
      label: msg('randomizer-world:block.sellers.says'),
      of: [
        { value: 'names', label: msg('randomizer-world:block.sellers.says.names') },
        { value: 'vague', label: msg('randomizer-world:block.sellers.says.vague') },
        { value: 'silent', label: msg('randomizer-world:block.sellers.says.silent') },
      ],
      start: 'names',
    },
    price: { kind: 'pick', label: msg('randomizer-world:block.sellers.price'), of: [WAY.original, WAY.bySeed], start: 'original' },
    rupees: {
      kind: 'range', label: msg('randomizer-world:block.sellers.rupees'), ...SELLER_PRICE_RANGE, start: [50, 500],
      shown: ({ price }) => price === 'by-seed',
    },
  },
  presets: [
    ORIGINAL_PRESET,
    {
      id: 'mystery',
      label: msg('randomizer-world:block.sellers.preset.mystery'),
      help: msg('randomizer-world:block.sellers.preset.mystery.help'),
      place: { says: 'silent' },
    },
    {
      id: 'bargain',
      label: msg('randomizer-world:block.sellers.preset.bargain'),
      help: msg('randomizer-world:block.sellers.preset.bargain.help'),
      place: { price: 'by-seed', rupees: [0, 100] },
    },
  ],
  preview: sellerPreview,
};

export { SELLER_BLOCK };
