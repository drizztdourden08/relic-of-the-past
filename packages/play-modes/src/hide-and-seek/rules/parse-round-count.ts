/* @layer package @kind logic */
import { HIDE_LIMITS } from './hide-rules.constants';
import type { NextHider, RoundCount } from './hide-rules.type';
import type { Refuse } from './refusal.type';
import { choiceAt, numberAt, recordAt } from './rule-readers';

const ROUND_KINDS: readonly RoundCount['kind'][] = ['count', 'everybody', 'points'];

const parseRoundCount = (value: unknown, nextHider: NextHider, refuse: Refuse): RoundCount => {
  const { kind: wanted, count, points } = recordAt(value, 'rounds', refuse);
  const kind = choiceAt(wanted, 'rounds.kind', ROUND_KINDS, refuse) ?? 'everybody';
  if (kind === 'count') return { kind, count: numberAt(count, 'rounds.count', HIDE_LIMITS.rounds, refuse) };
  if (kind === 'points') return { kind, points: numberAt(points, 'rounds.points', HIDE_LIMITS.goalPoints, refuse) };
  if (nextHider === 'same') refuse('rounds.kind', 'never-ends');
  return { kind };
};

export { parseRoundCount };
