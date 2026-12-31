/* @layer shared-game @kind logic */
import { itemPowerOf } from '../../item-power/item-power-rule';
import { TRUE, all, any } from '../rule-node-build';
import { BEE_WAYS, FAIRY_WAYS } from './find-ways.constants';
import { onFootIn } from './on-foot-in';
import { shelfNodes } from './shelf-nodes';
import type { ShopPrice } from '../../shops/shop-price.type';
import type { RuleNode } from '../rule-node.type';
import type { World } from '../../world.type';
import type { BottledFindWay } from './bottled-finds.type';

const waysOf = (world: World, content: 'fairy' | 'bee'): readonly BottledFindWay[] => {
  if (content === 'bee') return BEE_WAYS;
  return itemPowerOf(world).catchFairies ? FAIRY_WAYS : [];
};

const bottledFindNode = (world: World, price: ShopPrice | undefined): RuleNode => {
  if (price?.currency !== 'bottle' || world.options.bottledFindsAreFree === true) return TRUE;
  const { content, amount = 1 } = price;
  if (content !== 'fairy' && content !== 'bee') return TRUE;
  const caught = waysOf(world, content)
    .filter(({ most = amount, stands }) => amount <= most && stands?.(world) !== false)
    .map(({ region, needs }) => all(onFootIn(world, region), needs));
  return any(...caught, ...shelfNodes(world, content));
};

export { bottledFindNode };
