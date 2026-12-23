/* @layer renderer-components @kind types */
import type { NewChange } from '@rotp/game-core';
import type { WriteRefusal } from '@rotp/navigation';

type CheckWorld = 'light' | 'dark' | 'none';

type CheckState = 'done' | 'open';

type CheckWrite = 'writable' | WriteRefusal;

/** One check as the table shows and filters it: plain values only, the record found again by id. */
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
  change: (change: NewChange) => void;
}

interface CheckStateCellProps {
  row: CheckRowModel;
  block: Uint8Array;
  readOnly: boolean;
  change: (change: NewChange) => void;
}

interface CheckWriteCellProps {
  row: CheckRowModel;
  onGoTo: (fieldId: string) => void;
}

export type { CheckRowModel, CheckState, CheckStateCellProps, CheckWorld, CheckWrite, CheckWriteCellProps, ChecksBulkBarProps };
