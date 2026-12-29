/* @layer shared-together @kind logic */
import { PLACE } from './progress.constants';
import type { Merge, ShareChoices } from './progress.type';
import { ruleOf } from './rule-of';

const mergeOf = (at: number, { groups, hasSharedBottles, progressive }: ShareChoices): Merge => {
  const rule = ruleOf(at);
  if (rule === undefined || !groups.includes(rule.group)) return 'own';
  if (rule.first === PLACE.contents && !hasSharedBottles) return 'own';
  return progressive.includes(at) ? 'steps' : rule.merge;
};

export { mergeOf };
