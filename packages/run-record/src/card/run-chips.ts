/* @layer shared-run @kind logic */
import type { RunMark } from '../record/run-record.type';
import type { RunChip } from './run-card.type';
import { RULE_CHIPS, WARNING_CHIPS } from './run-card.constants';

const runChips = (marks: readonly RunMark[]): RunChip[] => {
  const held = new Set<string>(marks);
  const rules = RULE_CHIPS.map(([mark, used, clean]) => (held.has(mark) ? used : clean));
  return [...rules, ...WARNING_CHIPS.filter((chip) => held.has(chip))];
};

export { runChips };
