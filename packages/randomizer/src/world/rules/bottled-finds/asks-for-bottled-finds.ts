/* @layer shared-game @kind logic */
import type { ShopPrice } from '../../shops/shop-price.type';
import type { World } from '../../world.type';

const isBottledFind = (price: ShopPrice | undefined): boolean =>
  price?.currency === 'bottle' && (price.content === 'fairy' || price.content === 'bee');

const asksForBottledFinds = ({ options }: World): boolean => [
  ...Object.values(options.shopPrices ?? {}),
  ...Object.values(options.pondDemands ?? {}),
  ...Object.values(options.minigames?.prices ?? {}).flatMap((game) => Object.values(game)),
].some(isBottledFind);

export { asksForBottledFinds };
