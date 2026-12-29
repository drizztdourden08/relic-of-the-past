/* @layer shared-together @kind logic */
import { PROGRESSIVE, RULES } from './progress.constants';
import type { Merge, ShareChoices } from './progress.type';

const mergeOf = (at: number, { isProgressive }: ShareChoices): Merge => {
  if (isProgressive && PROGRESSIVE.includes(at)) return 'change';
  return RULES.find(({ first, last }) => at >= first && at <= last)?.merge ?? 'own';
};

export { mergeOf };
