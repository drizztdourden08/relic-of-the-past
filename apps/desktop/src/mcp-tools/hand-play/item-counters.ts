/* @layer renderer-app @kind logic */
import type { DevCore } from '@rotp/game-core';
import { bottleState } from './bottle-state';
import { readCounters } from './read-counters';

const itemCounters = (core: DevCore, item: string): object =>
  ({ ...readCounters(), ...(item === 'bottle' ? { bottle: bottleState(core) } : {}) });

export { itemCounters };
