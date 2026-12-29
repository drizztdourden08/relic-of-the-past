/* @layer package @kind logic */
import { HIDE_LIMITS } from './hide-rules.constants';
import type { NextHider, RoundCount } from './hide-rules.type';
import { ROUND_KINDS } from './parse-rules.constants';
import { choiceAt, numberAt, recordAt } from './readers';
import type { Refuse } from './refusal.type';

const parseRoundCount = (value: unknown, nextHider: NextHider, refuse: Refuse): RoundCount => {
  const { kind: wanted, count, points } = recordAt(value, 'rounds', refuse);
  const kind = choiceAt(wanted, 'rounds.kind', ROUND_KINDS, refuse) ?? 'everybody';
  if (kind === 'count') return { kind, count: numberAt(count, 'rounds.count', HIDE_LIMITS.rounds, refuse) };
  if (kind === 'points') return { kind, points: numberAt(points, 'rounds.points', HIDE_LIMITS.goalPoints, refuse) };
  if (nextHider === 'same') refuse('rounds.kind', 'never-ends');
  return { kind };
};

export { parseRoundCount };
