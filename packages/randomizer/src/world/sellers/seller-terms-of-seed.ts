/* @layer shared-game @kind logic */
import { createRng } from '../../rng';
import { drawRange, settingOfPlace, settingOfValues } from '../setting-pattern';
import { SELLER_BLOCK } from './seller-block.constants';
import { SELLER_PLACES, SELLER_PRICE_RANGE } from './seller-places.constants';
import type { PartialOptionValues } from '../options.type';
import type { SellerTermsView, SellerWords } from './seller.type';

const isWords = (value: string): value is SellerWords => value === 'names' || value === 'vague' || value === 'silent';

const sellerTermsOfSeed = (seed: string, values: PartialOptionValues): SellerTermsView => {
  const setting = settingOfValues(SELLER_BLOCK, values);
  return Object.fromEntries(SELLER_PLACES.flatMap(({ id, location, price: original }) => {
    const { says, price, rupees } = settingOfPlace(setting, id);
    const drawn = price === 'by-seed'
      ? drawRange(createRng(`${seed}:seller:${id}`), rupees, SELLER_PRICE_RANGE.step) : original;
    const words = isWords(says) ? says : 'names';
    return words === 'names' && drawn === original ? [] : [[location, { says: words, price: drawn }]];
  }));
};

export { sellerTermsOfSeed };
