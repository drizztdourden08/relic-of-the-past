/* @layer renderer-components @kind types */
import type { ChangeRequest } from '@rotp/game-core';
import type { WriteRefusal } from '@rotp/navigation';

type CheckWorld = 'light' | 'dark' | 'none';

type CheckState = 'done' | 'open';

type CheckWrite = 'writable' | WriteRefusal;

interface CheckRowModel {
  id: string;
  name: string;
  world: CheckWorld;
  region: string;
  dungeon: string;
  state: CheckState;
  write: CheckWrite;
}

interface ChecksBulkBarProps {
  rows: readonly CheckRowModel[];
  block: Uint8Array;
  readOnly: boolean;
  change: (change: ChangeRequest) => void;
}

interface CheckStateCellProps {
  row: CheckRowModel;
  block: Uint8Array;
  readOnly: boolean;
  change: (change: ChangeRequest) => void;
}

interface CheckNameCellProps {
  row: CheckRowModel;
}

interface CheckWriteCellProps {
  row: CheckRowModel;
  onGoTo: (fieldId: string) => void;
}

export type {
  CheckNameCellProps, CheckRowModel, CheckState, CheckStateCellProps, CheckWorld, CheckWriteCellProps, ChecksBulkBarProps,
};
