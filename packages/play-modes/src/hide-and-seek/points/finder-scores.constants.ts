/* @layer package @kind constants */
import { stepAt } from '../picture/step-at';
import type { FinderPoints } from '../rules/hide-rules.type';
import type { FinderScore } from './points.type';

const FINDER_SCORES: Readonly<Record<FinderPoints, FinderScore>> = {
  place: ({ round, place }) => round.startCount - place + 1,
  time: ({ round, rules, finding }) => rules.picture.sizes.length - stepAt(rules, finding.at - round.since) + 1,
  first: ({ round, place }) => (place === 1 ? round.startCount : 0),
};

export { FINDER_SCORES };
