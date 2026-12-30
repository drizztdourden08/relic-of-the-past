/* @layer renderer-app @kind logic */
import type { CheckRecord } from '@rotp/game-data';
import { itemKeyName, priceLabelOf, seenItemAt } from '@rotp/randomizer';
import type { Placement } from '@rotp/randomizer';
import type { PondAsk } from './check-sale.type';

const pondAsk = ({ id, pond }: CheckRecord, placement: Placement | null): PondAsk | undefined => {
  if (!pond) return undefined;
  const item = placement ? seenItemAt(id, placement) : undefined;
  const demand = placement?.pondDemands[id];
  return {
    pondId: pond.pondId,
    rung: pond.rung,
    ladder: pond.ladder ?? null,
    item: item === undefined ? null : itemKeyName(item),
    demand: demand ? priceLabelOf(demand) : null,
  };
};

export { pondAsk };
