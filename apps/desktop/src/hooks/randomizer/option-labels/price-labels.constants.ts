/* @layer renderer-hooks @kind constants */
import { msg } from '@drizztdourden08/brock-core/i18n';
import type { Message } from '@drizztdourden08/brock-core/i18n';
import type { ShopBottleContent, ShopCountedCurrency } from '@rotp/randomizer';

const CURRENCY_LABELS: Readonly<Record<ShopCountedCurrency, Message>> = {
  rupees: msg('views-cheats:counter.rupees'),
  arrows: msg('views-cheats:counter.arrows'),
  bombs: msg('views-cheats:counter.bombs'),
  hearts: msg('views-debug:row.hearts'),
};

const BOTTLE_CONTENT_LABELS: Readonly<Record<ShopBottleContent, Message>> = {
  fairy: msg('views-cheats:bottle.contents.fairy'),
  bee: msg('views-cheats:bottle.contents.bee'),
  'red-potion': msg('views-cheats:bottle.contents.red-potion'),
  'blue-potion': msg('views-cheats:bottle.contents.blue-potion'),
  'green-potion': msg('views-cheats:bottle.contents.green-potion'),
};

export { BOTTLE_CONTENT_LABELS, CURRENCY_LABELS };
