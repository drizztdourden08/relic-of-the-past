/* @layer renderer-app @kind store */
import type { RuleLines } from '@rotp/mod-rules';
import type { NamedNumbers } from './mod-world.type';

const placedNames: NamedNumbers & { lines: Readonly<Record<string, RuleLines>> } = { lines: {}, people: {}, items: {} };

export { placedNames };
