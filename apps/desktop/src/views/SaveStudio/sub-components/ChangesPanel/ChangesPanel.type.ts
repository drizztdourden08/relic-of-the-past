/* @layer renderer-components @kind types */
import type { ChangeRequest, SaveChange, SaveWarning } from '@rotp/game-core';

interface ChangesPanelProps {
  changes: readonly SaveChange[];
  warnings: readonly SaveWarning[];
  readOnly: boolean;
  onRevert: () => void;
  onClear: (change: ChangeRequest) => void;
  onGoTo: (fieldId: string) => void;
}

interface WarningRowProps {
  warning: SaveWarning;
  readOnly: boolean;
  onClear: (change: ChangeRequest) => void;
  onGoTo: (fieldId: string) => void;
}

export type { ChangesPanelProps, WarningRowProps };
