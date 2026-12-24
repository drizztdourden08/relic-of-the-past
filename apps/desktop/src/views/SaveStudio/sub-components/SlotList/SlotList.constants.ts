/* @layer renderer-components @kind constants */
import type { SlotStatus } from '@rotp/game-core';

const SLOT_LIST_SHAPE = { icon: true, columns: 0, action: true };

const FAULTY_STATUSES: ReadonlySet<SlotStatus> = new Set<SlotStatus>(['mirror-only', 'damaged']);

export { FAULTY_STATUSES, SLOT_LIST_SHAPE };
