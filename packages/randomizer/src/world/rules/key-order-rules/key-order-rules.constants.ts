/* @layer shared-game @kind constants */
import { BIG_DOOR_RULES } from './big-door-rules.constants';
import { OWN_DOOR_RULES } from './own-door-rules.constants';
import type { RuleEntry } from '../rule-entry.type';

const KEY_ORDER_RULES: readonly RuleEntry[] = [...OWN_DOOR_RULES, ...BIG_DOOR_RULES];

export { KEY_ORDER_RULES };
