/* @layer shared-game @kind logic */
import { compileRule } from '../rule-eval';
import { priceNode } from './price-node';
import type { Rule, World } from '../../world.type';
import type { ShopPrice } from '../../shops/shop-price.type';

const ruleForPrice = (price: ShopPrice, world: World): Rule => compileRule(priceNode(price, world));

export { ruleForPrice };
