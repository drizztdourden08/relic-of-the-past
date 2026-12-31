/* @layer packages @kind logic */
import { RuleError } from '@rotp/mod-rules';
import type { RulesBox } from '@rotp/mod-rules';
import { NAMES_GUARD, UNKNOWN_MARK } from './unknown-rules.constants';

const unknownRules = (open: (code: string) => RulesBox, code: string): { names: string[]; line: number | null } => {
  try {
    open(`${NAMES_GUARD}${code}`);
  } catch (error) {
    if (error instanceof RuleError && error.message.includes(UNKNOWN_MARK)) return { names: error.message.split(UNKNOWN_MARK)[1]?.split(' ') ?? [], line: error.line };
  }
  return { names: [], line: null };
};

export { unknownRules };
