/* @layer renderer-components @kind constants */
import { msg } from '@drizztdourden08/brock-core/i18n';
import type { Message } from '@drizztdourden08/brock-core/i18n';
import type { ShopWorld } from '@rotp/randomizer';

const WORLD_TITLES: Readonly<Record<ShopWorld, Message>> = {
  light: msg('views-navigation:world.light'),
  dark: msg('views-navigation:world.dark'),
};

const POSITION_LABELS: Readonly<Record<string, Message>> = {
  Left: msg('compounds:shop-slots-block.position.left'),
  Center: msg('compounds:shop-slots-block.position.center'),
  Right: msg('compounds:shop-slots-block.position.right'),
};

const SHOP_NAMES: Readonly<Record<string, Message>> = {
  'big-bomb-shop': msg('compounds:shop-slots-block.shop.big-bomb-shop'),
  'cave-shop-dark-death-mountain': msg('compounds:shop-slots-block.shop.cave-shop-dark-death-mountain'),
  'cave-shop-lake-hylia': msg('compounds:shop-slots-block.shop.cave-shop-lake-hylia'),
  'dark-lake-hylia-shop': msg('compounds:shop-slots-block.shop.dark-lake-hylia-shop'),
  'dark-world-lumberjack-shop': msg('compounds:shop-slots-block.shop.dark-world-lumberjack-shop'),
  'dark-world-potion-shop': msg('compounds:shop-slots-block.shop.dark-world-potion-shop'),
  'kakariko-shop': msg('compounds:shop-slots-block.shop.kakariko-shop'),
  'light-world-death-mountain-shop': msg('compounds:shop-slots-block.shop.light-world-death-mountain-shop'),
  'potion-shop': msg('compounds:shop-slots-block.shop.potion-shop'),
  'red-shield-shop': msg('compounds:shop-slots-block.shop.red-shield-shop'),
  'village-of-outcasts-shop': msg('compounds:shop-slots-block.shop.village-of-outcasts-shop'),
};

export { POSITION_LABELS, SHOP_NAMES, WORLD_TITLES };
