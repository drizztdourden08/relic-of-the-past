/* @layer renderer-components @kind types */
import type { VirtualGridCellBind } from '@drizztdourden08/tessera/composites';

/** A tag colour a byte can be tinted with. What a tint means belongs to the caller. */
type HexTint = 'amber' | 'blue' | 'cyan' | 'green' | 'lime' | 'orange' | 'pink' | 'rose' | 'teal' | 'violet';

interface HexLegendEntry {
  tint: HexTint;
  label: string;
}

interface HexLegendProps {
  /** The name of the legend for a screen reader. */
  label: string;
  entries: readonly HexLegendEntry[];
  /** The words beside the mark of a changed byte. Left out, the mark is not shown. */
  changedLabel?: string;
}

interface HexGridProps {
  /** The name of the grid for a screen reader. */
  label: string;
  bytes: Uint8Array;
  /** The bytes before the edits. A byte that differs from its base is underlined. */
  base?: Uint8Array;
  tintOf?: (offset: number) => HexTint | null;
  /** Bytes drawn faint, such as those a filter leaves out. */
  dimmed?: (offset: number) => boolean;
  /** Bytes that refuse typing. */
  locked?: (offset: number) => boolean;
  /** Bytes outlined as holding a value the caller flags. */
  marked?: ReadonlySet<number>;
  selected: number | null;
  readOnly?: boolean;
  onSelect: (offset: number) => void;
  onEdit: (offset: number, value: number) => void;
}

/** One tile of the grid: the label of a row when offset is null, else the byte at offset. */
interface HexTile {
  key: string;
  row: number;
  offset: number | null;
}

/** The high digit typed on a byte that waits for its low digit. */
interface PendingDigit {
  offset: number;
  high: number;
}

interface HexLook {
  bytes: Uint8Array;
  base?: Uint8Array;
  tintOf?: (offset: number) => HexTint | null;
  dimmed?: (offset: number) => boolean;
  locked?: (offset: number) => boolean;
  marked?: ReadonlySet<number>;
  selected: number | null;
}

interface HexTypingInput {
  readOnly: boolean;
  locked?: (offset: number) => boolean;
  onEdit: (offset: number, value: number) => void;
}

interface HexKey {
  key: string;
  ctrlKey: boolean;
  metaKey: boolean;
  altKey: boolean;
}

interface HexByteTileProps {
  cell: VirtualGridCellBind;
  offset: number;
  /** The two digits shown, or one digit and the mark of the one not typed yet. */
  text: string;
  picked: boolean;
  /** True when the byte refuses typing. */
  fixed: boolean;
  onSelect: (offset: number) => void;
  /** Returns true when the key typed a digit, so the grid leaves the key alone. */
  onType: (offset: number, event: HexKey) => boolean;
}

export type {
  HexByteTileProps, HexGridProps, HexKey, HexLegendEntry, HexLegendProps, HexLook, HexTile, HexTint, HexTypingInput, PendingDigit,
};
