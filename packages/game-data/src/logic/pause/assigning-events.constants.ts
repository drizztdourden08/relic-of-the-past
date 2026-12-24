/* @layer shared-game @kind constants */
import type { PauseEvent } from './pause.type';

const ASSIGNING_END_EVENT_TYPES: ReadonlySet<PauseEvent['type']> = new Set(['slot', 'pause', 'move']);

export { ASSIGNING_END_EVENT_TYPES };
