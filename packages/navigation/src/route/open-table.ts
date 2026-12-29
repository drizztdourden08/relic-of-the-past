/* @layer bridge-wasm @kind logic */
import type { AtlasGraph } from '../atlas';
import { needCost } from './need-cost';
import { needMet, rabbitMeets } from './need-met';
import { ITEM } from './route.constants';
import type { Possessions } from './route.type';

interface OpenTable {
  price: Int32Array;
  rabbitPrice: Int32Array;
  swims: boolean;
  sees: boolean;
  isRabbitIn: (place: number) => boolean;
}

const openTable = ({ needs, places }: AtlasGraph, has: Possessions): OpenTable => {
  const priced = (opens: (need: string) => boolean): Int32Array =>
    Int32Array.from(needs, (need) => (opens(need) ? needCost(need, has) : -1));
  const rabbit = !has.items.has(ITEM.pearl);
  return {
    price: priced((need) => needMet(need, has)),
    rabbitPrice: priced((need) => rabbitMeets(need, has)),
    swims: has.items.has(ITEM.flippers),
    sees: has.sees,
    isRabbitIn: (place) => rabbit && places[place]?.isDarkWorld === true,
  };
};

export { openTable };
export type { OpenTable };
