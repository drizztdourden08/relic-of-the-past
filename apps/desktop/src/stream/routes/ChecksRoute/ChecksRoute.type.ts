/* @layer renderer-app @kind types */
import type { CheckRecord, ItemId } from '@rotp/game-data';

interface FoundCheck {
  check: CheckRecord;
  item?: ItemId;
  foreignItem?: string;
}

interface CheckGroup {
  place: string | null;
  found: FoundCheck[];
}

export type { CheckGroup, FoundCheck };
