/* @layer shared @kind types */
import type { TrickSwitch } from './trick.type';

interface TrickLocks {
  off: readonly string[];
  on: readonly TrickSwitch[];
}

export type { TrickLocks };
