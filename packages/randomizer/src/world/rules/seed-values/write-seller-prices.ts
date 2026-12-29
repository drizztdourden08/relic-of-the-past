/* @layer shared-game @kind logic */
import { SELLER_PLACES } from '../../sellers';
import { seedKey } from '../seeded-price';
import type { World } from '../../world.type';
import type { SeedTable } from '../rules.type';

const writeSellerPrices = ({ options }: World, table: SeedTable): void => {
  for (const { location, price } of SELLER_PLACES) {
    table.set(seedKey.sellerPrice(location), options.sellers?.[location]?.price ?? price);
  }
};

export { writeSellerPrices };
