/* @layer shared-run @kind types */
import type { RunEventId, SplitDef } from '../record/run-record.type';

interface ListedSplit extends SplitDef {
  off?: boolean;
}

interface SplitList {
  id: string;
  name: string;
  splits: ListedSplit[];
}

interface SplitLists {
  activeId: string;
  lists: SplitList[];
}

interface SplitRow {
  id: string;
  name: string | null;
  event: RunEventId;
  reached: boolean;
  realMs: number | null;
  gameMs: number | null;
  gapMs: number | null;
}

export type { ListedSplit, SplitList, SplitLists, SplitRow };
