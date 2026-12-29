/* @layer shared-game @kind logic */
import { msg } from '@drizztdourden08/brock-core/i18n';
import type { Text } from '@drizztdourden08/brock-core/i18n';
import type { PriceValues } from '../blocks/block-fields.type';

/** What a round can cost at most, in Rupees, and how the price moves. */
const pricePreview = ({ price, asks, rupees, rounds }: PriceValues): Text => msg('randomizer-world:block.minigame.preview.price', {
  price, rounds, from: rupees[0], to: rupees[1], money: asks.includes('rupees') ? 'yes' : 'no', kinds: asks.length,
});

export { pricePreview };
