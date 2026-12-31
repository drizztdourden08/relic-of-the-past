/* @layer renderer-lib @kind types */
import type { CheckId, CheckRecord, CheckStatus, FilterState, GroupDimension, GroupNode, ItemId, RunContext } from '@rotp/game-data';
import type { Placement } from '@rotp/randomizer';
import type { useTrackerFeed } from '@drizztdourden08/brock-randomizer/renderer';
import type { TrackerReading } from '@drizztdourden08/brock-randomizer/tracker';
import type { TrackerTelling } from '../useTrackerTells';
import type { ViewMode } from '../../compounds/ChecksTracker';
import type { runKindOfSession } from '../../game/randomizer-client';
import type { NamedPlacementView, SessionStoreState } from '../../game/randomizer-client';

interface TrackerDataOptions {
  initialGrouping?: GroupDimension[];
  initialViewMode?: ViewMode;
  prefKey?: string;
  gathersPlaces?: boolean;
  tellsAll?: boolean;
}

interface TrackerStats {
  completed: number;
  reachable: number;
  blocked: number;
  total: number;
}

type RunKind = ReturnType<typeof runKindOfSession>;

type TrackerFeedNow = NonNullable<ReturnType<typeof useTrackerFeed>>;

interface AskedTricksInputs {
  placement: Placement | null;
  feed: ReturnType<typeof useTrackerFeed>;
  checks: readonly CheckRecord[];
  assumed: readonly string[];
}

interface UnusedDoorsInputs extends Omit<AskedTricksInputs, 'checks'> {
  gathersPlaces: boolean;
  hidesPlaces: boolean;
}

interface StoryStepsInputs extends AskedTricksInputs {
  hidesPlaces: boolean;
}

interface TrackerStatusInputs {
  placement: Placement | null;
  reading: TrackerReading | null;
}

interface TrackerStatuses {
  checkRecords: CheckRecord[];
  effectiveCheckRecords: CheckRecord[];
  snapshot: ReadonlyMap<CheckId, CheckStatus>;
}

interface TrackerRunInputs {
  session: SessionStoreState;
  runKind: RunKind;
  checkRecords: readonly CheckRecord[];
  inventory: ReadonlySet<ItemId>;
  completed: ReadonlySet<CheckId>;
  opened: ReadonlySet<CheckId>;
  tellsAll: boolean;
}

interface RunFactsInputs {
  placement: Placement | null;
  opened: ReadonlySet<string>;
  untold: ReadonlySet<string>;
  isStreaming: boolean;
}

interface ShownTreeInputs {
  checks: CheckRecord[];
  snapshot: ReadonlyMap<CheckId, CheckStatus>;
  run: RunContext;
  filter: FilterState;
  grouping: GroupDimension[];
}

interface ShownTree {
  stats: TrackerStats;
  groupTree: GroupNode;
}

interface UntoldPrizesInputs {
  placement: Placement | null;
  compasses: number;
  opened: ReadonlySet<string>;
}

interface TrackerRun {
  telling: TrackerTelling;
  placementView: NamedPlacementView;
  run: RunContext;
}

export type {
  AskedTricksInputs,
  RunFactsInputs,
  StoryStepsInputs,
  TrackerFeedNow,
  ShownTree,
  ShownTreeInputs,
  RunKind,
  TrackerDataOptions,
  TrackerRun,
  TrackerRunInputs,
  TrackerStats,
  TrackerStatusInputs,
  TrackerStatuses,
  UntoldPrizesInputs,
  UnusedDoorsInputs,
};
