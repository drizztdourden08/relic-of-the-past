/* @layer shared-run @kind constants */
import type { RunMark } from '../record/run-record.type';
import type { RunChip } from './run-card.type';

const RULE_CHIPS: readonly (readonly [RunMark, RunChip, RunChip])[] = [
  ['states', 'states', 'no-states'],
  ['turbo', 'turbo', 'no-turbo'],
  ['cheats', 'cheats', 'no-cheats'],
];

const WARNING_CHIPS: readonly RunChip[] = ['mods', 'started-late', 'save-edited', 'crash', 'copied', 'dev-tools', 'rules-changed', 'race-ended'];

export { RULE_CHIPS, WARNING_CHIPS };
