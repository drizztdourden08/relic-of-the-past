/* @layer shared-game @kind logic */
import { itemNameText } from '../../display-names/item-name-text';
import { msg } from '@drizztdourden08/brock-core/i18n';
import type { Message } from '@drizztdourden08/brock-core/i18n';
import type { ShopSlotFacts } from '../shop-slot.type';

const shopSlotDescriptionOf = ({ vanillaItem }: ShopSlotFacts): Message =>
  (vanillaItem === undefined
    ? msg('randomizer-world:desc.shopSlotNone')
    : msg('randomizer-world:desc.shopSlot', { get stock() { return itemNameText(vanillaItem); } }));

export { shopSlotDescriptionOf };
