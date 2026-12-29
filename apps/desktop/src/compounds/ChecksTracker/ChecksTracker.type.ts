/* @layer renderer-components @kind types */
import type { HTMLAttributes, ReactNode } from 'react';
import type { CheckRecord, ItemId, CheckStatus, FilterState, GroupDimension, GroupDimensionDef, GroupNode, PlaceCount, RunContext, SharedPlaceKey } from '@rotp/game-data';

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

interface PathPriceProps {
  path?: TrackerPath;
  checkId: string;
}

interface TrackerPath {
  prices: Readonly<Record<string, number>>;
  target: string | null;
  onAsk: (checkId: string, isOpen: boolean) => void;
}

type PathPress = Pick<HTMLAttributes<HTMLElement>, 'role' | 'tabIndex' | 'aria-pressed' | 'onClick' | 'onKeyDown'> & {
  'data-path'?: 'shown' | 'offered';
};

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

interface TrackerFiltersProps {
  filter: FilterState;
  onFilterChange: (filter: FilterState) => void;
  grouping: GroupDimension[];
  onGroupingChange: (dims: GroupDimension[]) => void;
  viewMode: ViewMode;
  onViewModeChange: (mode: ViewMode) => void;
  dimensions?: readonly GroupDimensionDef[];
  panels?: TrackerPanels;
  onPanelsChange?: (next: TrackerPanels) => void;
  run?: RunContext;
}

interface TrackerFilterPanelsProps {
  filter: FilterState;
  onFilterChange: (filter: FilterState) => void;
  grouping: GroupDimension[];
  onGroupingChange: (dims: GroupDimension[]) => void;
  showTagFilter: boolean;
  showGroupConfig: boolean;
  dimensions?: readonly GroupDimensionDef[];
}

interface TrackerLogicTogglesProps {
  filter: FilterState;
  onFilterChange: (filter: FilterState) => void;
  run?: RunContext;
}

interface CheckCardProps {
  path?: TrackerPath;
  check: CheckRecord;
  status: CheckStatus;
  item?: ItemId;
  foreignItem?: string;
  now?: boolean;
  leftOpen?: boolean;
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
  now?: boolean;
  leftOpen?: boolean;
  tailAt?: number;
}

interface LeftOpenPillProps {
  className?: string;
}

interface NowPillProps {
  now?: boolean;
  status: CheckStatus;
  className?: string;
}

interface FilterSearchProps {
  filter: FilterState;
  onFilterChange: (filter: FilterState) => void;
  activeCount: number;
  filtersOpen: boolean;
  onToggleFilters: () => void;
}

interface FilterControlsProps {
  filter: FilterState;
  onFilterChange: (filter: FilterState) => void;
  grouping: GroupDimension[];
  viewMode: ViewMode;
  onViewModeChange: (mode: ViewMode) => void;
  run?: RunContext;
  onToggleTags: () => void;
  onToggleGroupConfig: () => void;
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
}

export type {
  CheckCardProps, CheckEntry, CheckRow, CheckRowViewProps, CheckStatusIconProps, ChecksTrackerProps, FilterControlsProps,
  FilterSearchProps, GatheredChecks, GroupCountsProps, GroupNodeLook, LeftOpenPillProps, NameTails, NowPillProps, PathPress, PathPriceProps,
  PlaceCardProps, PlaceCountPillProps, PlaceNameProps, PlaceRowProps, StatusKey, SwapBadgeProps, TrackerCheckRowProps, TrackerFilterPanelsProps, TrackerFiltersProps, TrackerGroupTreeProps,
  TrackerLogicTogglesProps, TrackerPanels, TrackerPath, TrackerShape, TrackerSummaryProps, ViewMode,
};
