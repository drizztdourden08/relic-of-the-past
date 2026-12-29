/* @layer shared-game @kind constants */
import { msg } from '@drizztdourden08/brock-core/i18n';
import { CAPACITY_OPTION_SEEDS } from '../options-capacity/options-capacity.constants';
import { CAPACITY_BONUS_OPTION_SEEDS } from '../capacity/bonus/capacity-bonus-options.constants';
import { DIFFICULTY_OPTION_SEEDS } from '../difficulty/difficulty-options.constants';
import { ITEM_POWER_OPTION_SEEDS } from '../item-power/item-power-options.constants';
import { PROGRESSIVE_OPTION_SEEDS } from '../progressive/progressive-options.constants';
import { PROGRESSIVE_MODE_OPTION_SEEDS } from '../progressive/progressive-mode-options.constants';
import { RETRO_OPTION_SEEDS } from '../retro/retro-options';
import { POND_OPTION_SEEDS } from '../options-pond/options-pond.constants';
import { STANDARD_SHOP_SLOT_COUNT } from '../shops/shop-slot-facts';
import { SHOP_SLOT_DEPTH_SEED, SHOP_SLOT_OPTION_SEEDS } from '../shops/shop-slot-options';
import {
  SHOP_PRICE_MODIFIER_DEFAULT, SHOP_PRICE_MODIFIER_MAX, SHOP_PRICE_MODIFIER_MIN,
  SHOP_PRICE_OPTION_SEEDS,
} from '../shops/shop-price-options';
import { DEFAULT_HINTS, HINTS_KEY } from '../telepathic-hints/telepathic-hints.constants';
import { choiceSeed } from './choice-seed';
import { optionChoices } from './option-choices';
import { rangeSeed } from './range-seed';
import { toggleSeed } from './toggle-seed';
import type { OptionSeed } from '../options.type';

const ITEM_OPTION_SEEDS: readonly OptionSeed[] = [
  ...DIFFICULTY_OPTION_SEEDS,
  ...ITEM_POWER_OPTION_SEEDS,
  ...PROGRESSIVE_OPTION_SEEDS,
  ...PROGRESSIVE_MODE_OPTION_SEEDS,
  toggleSeed({ key: 'retro_bow', displayName: msg('randomizer-world:option.retro_bow'), group: 'items' }, false),
  ...RETRO_OPTION_SEEDS,
  choiceSeed({ key: HINTS_KEY, displayName: msg('randomizer-world:option.hints'), group: 'other' },
    optionChoices(['off', 0], ['on', 2], ['full', 3]), DEFAULT_HINTS, 'on'),
  rangeSeed({ key: 'shop_item_slots', displayName: msg('randomizer-world:option.shop_item_slots'), group: 'shops' },
    { min: 0, max: STANDARD_SHOP_SLOT_COUNT }, 0),
  SHOP_SLOT_DEPTH_SEED,
  ...SHOP_SLOT_OPTION_SEEDS,
  ...SHOP_PRICE_OPTION_SEEDS,
  rangeSeed({ key: 'shop_price_modifier', displayName: msg('randomizer-world:option.shop_price_modifier'), group: 'shops' },
    { min: SHOP_PRICE_MODIFIER_MIN, max: SHOP_PRICE_MODIFIER_MAX }, SHOP_PRICE_MODIFIER_DEFAULT),
  ...CAPACITY_OPTION_SEEDS,
  ...CAPACITY_BONUS_OPTION_SEEDS,
  ...POND_OPTION_SEEDS,
];

export { ITEM_OPTION_SEEDS };
