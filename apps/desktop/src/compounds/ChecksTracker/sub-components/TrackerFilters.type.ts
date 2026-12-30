/* @layer renderer-components @kind types */
import type { FilterState, GroupDimension, GroupDimensionDef, RunContext } from '@rotp/game-data';
import type { TrackerPanels, ViewMode } from '../ChecksTracker.type';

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

export type {
  FilterControlsProps, FilterSearchProps, TrackerFilterPanelsProps, TrackerFiltersProps, TrackerLogicTogglesProps,
};
