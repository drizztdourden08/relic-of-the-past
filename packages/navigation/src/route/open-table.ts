/* @layer bridge-wasm @kind logic */
import type { AtlasGraph } from '../atlas';
import { coveredCells } from './covered-cells';
import { needCost } from './need-cost';
import { needMet } from './need-met';
import type { OpenTable } from './open-table.type';
import { rabbitMeets } from './rabbit-meets';
import { ITEM } from './route.constants';
import type { Possessions } from './route.type';

const openTable = ({ needs, places }: AtlasGraph, has: Possessions): OpenTable => {
  const priced = (opens: (need: string) => boolean): Int32Array =>
    Int32Array.from(needs, (need) => (opens(need) ? needCost(need, has) : -1));
  const rabbit = !has.items.has(ITEM.pearl);
  return {
    price: priced((need) => needMet(need, has)),
    rabbitPrice: priced((need) => rabbitMeets(need, has)),
    swims: has.items.has(ITEM.flippers),
    sees: has.sees,
    layout: has.layout ?? null,
    covered: coveredCells(has.layout ?? null),
    isRabbitIn: (place) => rabbit && (places[place]?.isDarkWorld === true || places[place]?.indoors === true),
  };
};

export { openTable };
