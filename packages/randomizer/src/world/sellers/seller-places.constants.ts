/* @layer shared-game @kind constants */
import { msg } from '@drizztdourden08/brock-core/i18n';
import type { SettingPlace } from '../setting-pattern';
import type { SellerPlace } from './seller.type';

const KING_ZORA: SellerPlace = { id: 'king-zora', location: 'check-019', price: 500 };

const BOTTLE_MERCHANT: SellerPlace = { id: 'bottle-merchant', location: 'check-007', price: 100 };

const SELLER_PLACES: readonly SellerPlace[] = [KING_ZORA, BOTTLE_MERCHANT];

const SELLER_SETTING_PLACES: readonly SettingPlace[] = [
  { id: KING_ZORA.id, label: msg('randomizer-world:block.sellers.king-zora') },
  { id: BOTTLE_MERCHANT.id, label: msg('randomizer-world:block.sellers.bottle-merchant') },
];

const SELLER_PRICE_RANGE = { min: 0, max: 500, step: 10 } as const;

export { BOTTLE_MERCHANT, KING_ZORA, SELLER_PLACES, SELLER_PRICE_RANGE, SELLER_SETTING_PLACES };
