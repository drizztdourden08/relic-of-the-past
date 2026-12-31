/* @layer shared-game @kind logic */
import type { ToldKind } from '@rotp/game-data';
import { USEFUL_ITEMS } from '../pool/item-classes.constants';
import { isProgressionUnder } from '../pool/progression-class';
import type { ItemKey } from '../item-ids';
import type { KindSources } from './tracker-tells.type';

const itemKindOf = ({ stats, enemyNumbers }: KindSources): (item: ItemKey) => ToldKind => {
  const isImportant = isProgressionUnder(stats.capacity, enemyNumbers);
  return (item) => {
    if (isImportant(item)) return 'important';
    return USEFUL_ITEMS.has(item) ? 'useful' : 'other';
  };
};

export { itemKindOf };
