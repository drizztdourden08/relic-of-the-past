/* @layer renderer-components @kind constants */
import type { RepeatSource } from './enclosing-repeat-of.type';

const PER_BUTTON: RepeatSource = { count: { from: 'data', expr: 'slot_count' }, perButton: true };

export { PER_BUTTON };
