/* @layer packages @kind constants */
import type { RuleHook } from '../box/rules-box.type';

const HOOKS_THAT_WAIT: ReadonlySet<RuleHook> = new Set(['room', 'item', 'killed', 'talk', 'found']);

export { HOOKS_THAT_WAIT };
