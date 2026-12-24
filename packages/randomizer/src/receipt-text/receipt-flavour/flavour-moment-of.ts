/* @layer shared-game @kind logic */
import { completesHeart } from './completes-heart';
import { isFirstOfSet } from './is-first-of-set';
import { isLastOfSet } from './is-last-of-set';
import type { FlavourMoment, FlavourParams } from './receipt-flavour.type';

const flavourMomentOf = ({ key, count }: FlavourParams): FlavourMoment => {
  if (key === 'heart-piece') return completesHeart(count) ? 'last' : 'plain';
  if (isLastOfSet(count)) return 'last';
  return isFirstOfSet(count) ? 'first' : 'plain';
};

export { flavourMomentOf };
