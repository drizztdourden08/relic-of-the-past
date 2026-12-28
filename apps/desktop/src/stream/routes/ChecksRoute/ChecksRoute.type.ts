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

interface LastChecksProps {
  found: readonly FoundCheck[];
}

export type { AreaListProps, CountBarProps, FoundCheck, LastChecksProps };
