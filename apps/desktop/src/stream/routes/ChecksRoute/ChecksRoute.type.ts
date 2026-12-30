/* @layer renderer-app @kind types */
import type { CheckRecord, ItemId } from '@rotp/game-data';
import type { TrackerArea } from '@rotp/stream-views';

interface FoundCheck {
  check: CheckRecord;
  item?: ItemId;
  foreignItem?: string;
  picture?: string;
}

interface CountBarProps {
  taken: number;
  total: number;
}

interface AreaListProps {
  areas: readonly TrackerArea[];
}

interface AreaPlan {
  columns: number;
  rows: number;
}

interface AreaNeeds {
  width: number;
  row: number;
}

interface AreaPlanArgs {
  count: number;
  needs: AreaNeeds;
  width: number;
  height: number;
}

interface LastChecksProps {
  found: readonly FoundCheck[];
}

export type { AreaListProps, AreaNeeds, AreaPlan, AreaPlanArgs, CountBarProps, FoundCheck, LastChecksProps };
