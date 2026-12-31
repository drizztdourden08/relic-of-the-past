/* @layer renderer-app @kind logic */
import type { RuleItems } from '@rotp/mod-rules';
import { FIRST_RULE_ITEM } from '@rotp/mods';

const itemsForRules = (items: RuleItems): RuleItems => Object.fromEntries(Object.entries(items).map(([name, number]) => [name, FIRST_RULE_ITEM + number]));

export { itemsForRules };
