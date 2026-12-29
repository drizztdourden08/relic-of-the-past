/* @layer shared-game @kind constants */
import { msg } from '@drizztdourden08/brock-core/i18n';
import type { SettingChoice } from '../setting-pattern';
import { CANONICAL_SLOTS } from '../shops/shop-slot-facts';
import type { KeyShop } from './universal-keys.type';

const KEY_SHOP_IDS = [
  'kakariko-shop', 'cave-shop-lake-hylia', 'light-world-death-mountain-shop', 'cave-shop-dark-death-mountain', 'red-shield-shop',
  'dark-lake-hylia-shop', 'dark-world-lumberjack-shop', 'village-of-outcasts-shop', 'dark-world-potion-shop',
] as const;

const FIRST_SHOP = KEY_SHOP_IDS[0];

const KEY_SHOPS: readonly KeyShop[] = KEY_SHOP_IDS.flatMap((id) => CANONICAL_SLOTS
  .filter(({ shopId, position }) => shopId === id && position === 'Center')
  .map(({ canonicalIndex, region }) => ({ id, slot: canonicalIndex, region })));

const KEY_SHOP_CHOICES: readonly SettingChoice[] =
  KEY_SHOP_IDS.map((id) => ({ value: id, label: msg(`randomizer-world:block.universal-keys.shop.${id}`) }));

export { FIRST_SHOP, KEY_SHOPS, KEY_SHOP_CHOICES, KEY_SHOP_IDS };
