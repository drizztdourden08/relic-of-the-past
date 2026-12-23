/* @layer renderer-components @kind types */
import type { NewChange, SaveWarning } from '@rotp/game-core';

interface RangeCalloutsProps {
  warnings: readonly SaveWarning[];
  readOnly: boolean;
  change: (change: NewChange) => void;
}

export type { RangeCalloutsProps };
