/* @layer renderer-components @kind types */
import type { CheckRecord } from '@rotp/game-data';
import type { NewChange, SaveField } from '@rotp/game-core';

type FlagSource = 'rooms' | 'overworld' | 'ledger';

type FlagMode = 'all' | 'set' | 'changed';

/** One line of a list: a room word, an overworld byte or a byte of the event ledger, with the words a search reads. */
interface FlagRow {
  key: string;
  source: FlagSource;
  index: number;
  field: SaveField;
  bits: number;
  id: string;
  name: string;
  place: string;
  search: string;
}

/** What a line is called: the id of its screen record, its name, and its dungeon or world. */
type LineWords = Pick<FlagRow, 'id' | 'name' | 'place'>;

/** The records that own one bit, by line, then by mask. */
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

/** Where a record keeps its bit: the list, the line and the mask. */
interface FlagSpot {
  source: FlagSource;
  index: number;
  mask: number;
}

interface FlagsTabParams extends FlagBlocks {
  readOnly: boolean;
  focus: string | null;
  change: (change: NewChange) => void;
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
  BitOwners, FlagBlocks, FlagFilter, FlagMode, FlagRow, FlagSource, FlagSpot, FlagsDetailProps, FlagsListProps, FlagsListRowProps, FlagsTabParams,
  FlagsToolbarProps, LineWords,
};
