/* @layer shared-together @kind logic */
import { RULES } from './progress.constants';
import type { ProgressRule } from './progress.type';

const ruleOf = (at: number): ProgressRule | undefined => RULES.find(({ first, last }) => at >= first && at <= last);

export { ruleOf };
