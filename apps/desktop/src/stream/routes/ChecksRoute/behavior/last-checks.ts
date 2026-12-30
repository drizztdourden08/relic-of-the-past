/* @layer renderer-app @kind logic */
import { find } from '@rotp/game-data';
import type { CheckRecord, ItemId } from '@rotp/game-data';
import type { StreamCard } from '@rotp/stream-views';
import type { FoundCheck } from '../ChecksRoute.type';

const foundOf = ({ checkId, item, foreignItem, picture }: StreamCard): FoundCheck[] => {
  const [check] = find('check', ({ id }: CheckRecord) => id === checkId);
  return check === undefined ? [] : [{
    check, item: (item ?? undefined) as ItemId | undefined, foreignItem: foreignItem ?? undefined, picture: picture ?? undefined,
  }];
};

const lastChecks = (cards: readonly StreamCard[], rows: number): FoundCheck[] =>
  (rows > 0 ? cards.slice(-rows) : []).flatMap(foundOf).reverse();

export { lastChecks };
