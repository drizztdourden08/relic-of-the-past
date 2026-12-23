/* @layer renderer-components @kind constants */
import type { SlotClash } from './slot-clashes.type';

const GAMEPLAY_VERBS = ['up', 'down', 'left', 'right', 'pause', 'map', 'quickMenu'] as const;

const NO_CLASHES: readonly SlotClash[] = [];

export { GAMEPLAY_VERBS, NO_CLASHES };
