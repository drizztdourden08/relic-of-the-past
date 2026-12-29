/* @layer renderer-stores @kind types */
import type { NoticeEntry } from '@drizztdourden08/brock-randomizer/archipelago';
import type { CheckRecord, ItemId } from '@rotp/game-data';

interface ShownCheck {
  id: string;
  check: CheckRecord;
  paid?: ItemId;
  at: number;
  more: readonly CheckRecord[];
}

interface ShownToastsStore {
  checks: readonly ShownCheck[];
  notices: readonly NoticeEntry[];
  shown: readonly string[];
}

export type { ShownCheck, ShownToastsStore };
