/* @layer renderer-components @kind constants */
import type { PadVerb } from '@app/input/pad-verbs';

const GO_VERBS: readonly PadVerb[] = ['confirm'];
const LEAVE_VERBS: readonly PadVerb[] = ['cancel'];
const LEAVE_HELD_MS = 1000;

export { GO_VERBS, LEAVE_HELD_MS, LEAVE_VERBS };
