/* @layer renderer-components @kind types */
import type { CheckRecord } from '@rotp/game-data';
import type { ChangeRequest, SaveField } from '@rotp/game-core';

type FlagSource = 'rooms' | 'overworld' | 'ledger';

type FlagMode = 'all' | 'set' | 'changed';

interface FlagRow {
  key: string;
  source: FlagSource;
  index: number;
  field: SaveField;
  bits: 8 | 16;
  id: string;
  name: string;
  place: string;
  search: string;
}

type LineWords = Pick<FlagRow, 'id' | 'name' | 'place'>;

type BitOwners = Map<string, Map<number, CheckRecord>>;

interface FlagFilter {
  source: FlagSource;
  text: string;
  mode: FlagMode;
}

interface FlagBlocks {
  block: Uint8Array;
  base: Uint8Array;
}

interface FlagChangeParams {
  block: Uint8Array;
  field: SaveField;
  value: number;
  labelKey: string;
  bit?: string;
}

interface FlagSpot {
  source: FlagSource;
  index: number;
  mask: number;
}

interface FlagsTabParams extends FlagBlocks {
  readOnly: boolean;
  focus: string | null;
  change: (change: ChangeRequest) => void;
}

interface FlagsToolbarProps extends FlagFilter {
  onSource: (source: FlagSource) => void;
  onText: (text: string) => void;
  onMode: (mode: FlagMode) => void;
}

interface FlagsListProps extends FlagBlocks {
  rows: readonly FlagRow[];
  current: string | null;
  onPick: (row: FlagRow) => void;
}

interface FlagsListRowProps extends FlagBlocks {
  row: FlagRow;
}

interface FlagsDetailProps extends FlagBlocks {
  row: FlagRow | null;
  readOnly: boolean;
  onToggle: (row: FlagRow, mask: number) => void;
  onFill: (row: FlagRow) => void;
  onReset: (row: FlagRow) => void;
}

export type {
  BitOwners, FlagBlocks, FlagChangeParams, FlagFilter, FlagMode, FlagRow, FlagSource, FlagSpot, FlagsDetailProps, FlagsListProps, FlagsListRowProps,
  FlagsTabParams, FlagsToolbarProps, LineWords,
};
