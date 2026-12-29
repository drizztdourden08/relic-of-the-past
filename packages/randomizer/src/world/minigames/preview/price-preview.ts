/* @layer shared-game @kind logic */
import { msg } from '@drizztdourden08/brock-core/i18n';
import type { Text } from '@drizztdourden08/brock-core/i18n';
import type { PriceValues } from '../blocks/block-fields.type';
import { askedKinds } from './asked-kinds';

const pricePreview = (values: PriceValues): Text => {
  const { price, asks, rounds } = values;
  return msg('randomizer-world:block.minigame.preview.price', {
    price, rounds, kinds: asks.length === 0 ? 'none' : 'some',
    get asked() { return askedKinds(values); },
  });
};

export { pricePreview };
