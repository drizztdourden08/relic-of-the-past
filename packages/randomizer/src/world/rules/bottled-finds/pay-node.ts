/* @layer shared-game @kind logic */
import { seededPriceNode } from '../seeded-price';
import { bottledFindNode } from './bottled-find-node';
import type { ShopPrice } from '../../shops/shop-price.type';
import type { RuleNode } from '../rule-node.type';
import type { World } from '../../world.type';

const payNode = (world: World, prefix: string, price: ShopPrice | undefined): RuleNode =>
  seededPriceNode(prefix, world.options.pricesAskHeld, bottledFindNode(world, price));

export { payNode };
