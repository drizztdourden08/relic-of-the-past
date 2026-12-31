/* @layer renderer-app @kind store */
import type { RuleLines, RulePeople } from '@rotp/mod-rules';

const placedNames: { lines: Readonly<Record<string, RuleLines>>; people: Readonly<Record<string, RulePeople>> } = { lines: {}, people: {} };

export { placedNames };
