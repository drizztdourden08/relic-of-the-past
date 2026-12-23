/* @layer renderer-components @kind types */
import type { MessageKey } from '@drizztdourden08/brock-core/i18n';
import type { LabelArgs, SaveField } from '@rotp/game-core';
import type { CheckRecord, DungeonRecord } from '@rotp/game-data';
import type { DungeonPlanMode } from '@rotp/navigation';
import type { FieldEditProps } from '../../behavior/studio-tab.type';

type WorldFilter = 'all' | 'light' | 'dark';

type DungeonPart = 'small-keys' | 'big-key' | 'map' | 'compass';

interface FlagPart {
  part: DungeonPart;
  item: 'bigKey' | 'map' | 'compass';
  labelKey: MessageKey;
}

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

interface RowsPlanParams {
  rows: readonly DungeonRowModel[];
  mode: DungeonPlanMode;
  block: Uint8Array;
  labelKey: string;
  labelArgs?: LabelArgs;
}

interface DungeonToolbarProps extends FieldEditProps {
  rows: readonly DungeonRowModel[];
  filter: WorldFilter;
  onFilter: (filter: WorldFilter) => void;
}

interface DungeonRowProps extends FieldEditProps {
  row: DungeonRowModel;
}

interface DungeonFieldProps extends FieldEditProps {
  fieldId: string | null;
}

interface DungeonFlagCellProps extends DungeonFieldProps {
  label: string;
}

interface DungeonKeysCellProps extends DungeonFieldProps {
  total: number;
}

export type {
  DungeonFieldProps, DungeonFlagCellProps, DungeonKeysCellProps, DungeonPart, DungeonRowModel, DungeonRowProps, DungeonToolbarProps, FlagPart,
  RowsPlanParams, WorldFilter,
};
