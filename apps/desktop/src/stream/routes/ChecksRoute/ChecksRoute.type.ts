/* @layer renderer-app @kind types */
import type { CheckRecord, ItemId } from '@rotp/game-data';
import type { TrackerArea } from '@rotp/stream-views';

interface FoundCheck {
  check: CheckRecord;
  item?: ItemId;
  foreignItem?: string;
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

interface AreaPlanArgs {
  count: number;
  needs: number;
  width: number;
  height: number;
}

interface LastChecksProps {
  found: readonly FoundCheck[];
}

export type { AreaListProps, AreaPlan, AreaPlanArgs, CountBarProps, FoundCheck, LastChecksProps };
