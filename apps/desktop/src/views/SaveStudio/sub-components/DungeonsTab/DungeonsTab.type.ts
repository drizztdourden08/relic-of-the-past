/* @layer renderer-components @kind types */
import type { ChangeRequest, SaveField } from '@rotp/game-core';
import type { CheckRecord, DungeonRecord } from '@rotp/game-data';

type WorldFilter = 'all' | 'light' | 'dark';

type DungeonPart = 'small-keys' | 'big-key' | 'map' | 'compass';

interface DungeonRowModel {
  dungeon: DungeonRecord;
  name: string;
  world: 'light' | 'dark';
  boss: CheckRecord | null;
  bossDone: boolean;
  prize: SaveField | null;
  checksDone: number;
  checksTotal: number;
}

interface DungeonEditProps {
  block: Uint8Array;
  readOnly: boolean;
  change: (change: ChangeRequest) => void;
}

interface DungeonToolbarProps extends DungeonEditProps {
  rows: readonly DungeonRowModel[];
  filter: WorldFilter;
  onFilter: (filter: WorldFilter) => void;
}

interface DungeonRowProps extends DungeonEditProps {
  row: DungeonRowModel;
}

interface DungeonFlagCellProps extends DungeonEditProps {
  fieldId: string | null;
  label: string;
}

interface DungeonKeysCellProps extends DungeonEditProps {
  fieldId: string | null;
  total: number;
}

export type {
  DungeonEditProps, DungeonFlagCellProps, DungeonKeysCellProps, DungeonPart, DungeonRowModel, DungeonRowProps, DungeonToolbarProps,
  WorldFilter,
};
