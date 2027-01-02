/* @layer renderer-components @kind types */
import type { ReactNode } from 'react';
import type { CheckRecord, ItemId, CheckStatus, FilterState, GroupDimension, GroupDimensionDef, GroupNode, PlaceCount, RunContext, SharedPlaceKey, ToldKind } from '@rotp/game-data';
import type { TrackerPath } from './behavior/tracker-path.type';

type ViewMode = 'compact' | 'detailed' | 'visual';

interface TrackerStats {
  completed: number;
  reachable: number;
  blocked: number;
  total: number;
}

interface TrackerPanels {
  filters: boolean;
  groupConfig: boolean;
  tags: boolean;
}

interface ChecksTrackerProps {
  path?: TrackerPath;
  stats: TrackerStats;
  filter: FilterState;
  onFilterChange: (filter: FilterState) => void;
  grouping: GroupDimension[];
  onGroupingChange: (dimensions: GroupDimension[]) => void;
  viewMode: ViewMode;
  onViewModeChange: (mode: ViewMode) => void;
  groupTree: GroupNode;
  statuses: ReadonlyMap<string, CheckStatus>;
  eventStatus?: ReadonlyMap<string, boolean>;
  run?: RunContext;
  dimensions?: readonly GroupDimensionDef[];
  panels?: TrackerPanels;
  onPanelsChange?: (next: TrackerPanels) => void;
  expandedGroups?: readonly string[];
  onToggleGroup?: (key: string) => void;
  notice?: ReactNode;
  stickyHeader?: boolean;
  className?: string;
}

interface CheckCardProps {
  path?: TrackerPath;
  check: CheckRecord;
  status: CheckStatus;
  item?: ItemId;
  foreignItem?: string;
  picture?: string;
  kind?: ToldKind;
  now?: boolean;
  leftOpen?: boolean;
  steps?: string;
  tricks?: string;
  tailAt?: number;
}

type NameTails = ReadonlyMap<string, number>;

interface PlaceNameProps {
  name: string;
  tailAt?: number;
  className?: string;
}

interface GatheredChecks {
  place: SharedPlaceKey;
  count: PlaceCount;
  gifts: readonly CheckEntry[];
}

interface CheckEntry {
  key: string;
  check: CheckRecord;
  item?: ItemId;
  gathered?: GatheredChecks;
}

interface PlaceCardProps {
  gathered: GatheredChecks;
  run?: RunContext;
}

interface PlaceRowProps extends PlaceCardProps {
  detailed: boolean;
}

interface PlaceCountPillProps {
  count: PlaceCount;
  className?: string;
}

interface CheckRow {
  key: string;
  entries: readonly CheckEntry[];
}

interface CheckRowViewProps {
  path?: TrackerPath;
  row: CheckRow;
  columns: number;
  statuses: ReadonlyMap<string, CheckStatus>;
  eventStatus?: ReadonlyMap<string, boolean>;
  viewMode: ViewMode;
  run?: RunContext;
  tails: NameTails;
}

type StatusKey = CheckStatus | 'total';

interface CheckStatusIconProps {
  status: StatusKey;
  size?: number;
}

interface SwapBadgeProps {
  check: CheckRecord;
  shown?: ItemId;
}

interface TrackerCheckRowProps {
  path?: TrackerPath;
  check: CheckRecord;
  status: CheckStatus;
  detailed?: boolean;
  item?: ItemId;
  foreignItem?: string;
  kind?: ToldKind;
  now?: boolean;
  leftOpen?: boolean;
  steps?: string;
  tricks?: string;
  tailAt?: number;
}

interface TrickPillProps {
  tricks?: string;
  className?: string;
}

interface StepPillProps {
  steps?: string;
  className?: string;
}

interface LeftOpenPillProps {
  className?: string;
}

interface NowPillProps {
  now?: boolean;
  status: CheckStatus;
  className?: string;
}

interface TrackerGroupTreeProps {
  path?: TrackerPath;
  node: GroupNode;
  statuses: ReadonlyMap<string, CheckStatus>;
  eventStatus?: ReadonlyMap<string, boolean>;
  viewMode: ViewMode;
  run?: RunContext;
  expandedGroups?: readonly string[];
  onToggleGroup?: (key: string) => void;
}

interface TrackerShape {
  narrow: boolean;
  short: boolean;
  columns: number;
}

interface GroupCountsProps {
  stats: GroupNode['stats'];
  short: boolean;
  hidesReach?: boolean;
}

interface GroupNodeLook {
  labelOf: (node: GroupNode) => string;
  metaOf: (node: GroupNode) => ReactNode;
  rowsOf: (checks: readonly CheckRecord[]) => readonly CheckRow[];
}

interface TrackerSummaryProps {
  completed: number;
  reachable: number;
  blocked: number;
  total: number;
  hidesReach?: boolean;
}

export type {
  CheckCardProps, CheckEntry, CheckRow, CheckRowViewProps, CheckStatusIconProps, ChecksTrackerProps, GatheredChecks,
  GroupCountsProps, GroupNodeLook, LeftOpenPillProps, NameTails, NowPillProps, PlaceCardProps, PlaceCountPillProps,
  PlaceNameProps, PlaceRowProps, StatusKey, StepPillProps, SwapBadgeProps, TrackerCheckRowProps, TrackerGroupTreeProps,
  TrackerPanels, TrackerShape, TrackerSummaryProps, TrickPillProps, ViewMode,
};
