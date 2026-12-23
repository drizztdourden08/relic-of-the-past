/* @layer renderer-components @kind types */
import type { ChangeRequest, SaveField, SaveWarning } from '@rotp/game-core';
import type { StudioTabProps } from '../../behavior/studio-tab.type';

type RawMode = 'all' | 'named' | 'unnamed' | 'changed';

type RawView = 'hex' | 'table';

interface RawRow {
  key: string;
  offset: number;
  width: number;
  field: SaveField | null;
}

interface RawEntry extends RawRow {
  name: string;
  group: string;
  search: string;
}

interface RawPick {
  offset: number;
  fieldId: string | null;
}

interface RawFilter {
  text: string;
  mode: RawMode;
}

interface RawBlocks {
  block: Uint8Array;
  base: Uint8Array;
}

interface RawToolbarProps extends RawFilter {
  view: RawView;
  onText: (text: string) => void;
  onMode: (mode: RawMode) => void;
  onView: (view: RawView) => void;
}

interface RawHexProps extends RawBlocks {
  readOnly: boolean;
  kept: ReadonlySet<number> | null;
  marked: ReadonlySet<number>;
  selected: number | null;
  onSelect: (offset: number) => void;
  onEdit: (offset: number, value: number) => void;
}

interface RawTableProps extends RawBlocks {
  entries: readonly RawEntry[];
  marked: ReadonlySet<number>;
  current: string | null;
  onPick: (entry: RawEntry) => void;
}

interface RawTableRowProps extends RawBlocks {
  entry: RawEntry;
  flagged: boolean;
}

interface ByteEditProps {
  block: Uint8Array;
  offset: number;
  readOnly: boolean;
  change: (change: ChangeRequest) => void;
}

interface ByteInspectorProps extends Pick<StudioTabProps, 'block' | 'readOnly' | 'change' | 'onGoTo' | 'tabOf'> {
  offset: number | null;
}

interface ByteFieldProps extends Pick<StudioTabProps, 'block' | 'readOnly' | 'change' | 'onGoTo' | 'tabOf'> {
  field: SaveField;
}

interface ByteBitsProps {
  value: number;
  fixed: boolean;
  onSet: (value: number) => void;
}

interface ByteHeadProps extends ByteBitsProps {
  offset: number;
}

interface FieldOption {
  value: number;
  label: string;
}

interface RawTabParams extends RawBlocks {
  readOnly: boolean;
  warnings: readonly SaveWarning[];
  focus: string | null;
  change: (change: ChangeRequest) => void;
}

export type {
  ByteBitsProps, ByteEditProps, ByteFieldProps, ByteHeadProps, ByteInspectorProps, FieldOption, RawBlocks, RawEntry, RawFilter,
  RawHexProps, RawMode, RawPick, RawRow, RawTabParams, RawTableProps, RawTableRowProps, RawToolbarProps, RawView,
};
