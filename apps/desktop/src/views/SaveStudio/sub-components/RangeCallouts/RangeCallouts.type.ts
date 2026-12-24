/* @layer renderer-components @kind types */
import type { ChangeRequest, SaveWarning } from '@rotp/game-core';

interface RangeCalloutsProps {
  warnings: readonly SaveWarning[];
  readOnly: boolean;
  change: (change: ChangeRequest) => void;
}

export type { RangeCalloutsProps };
