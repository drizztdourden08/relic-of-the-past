/* @layer shared-run @kind types */
import type { RunEventId, SplitDef } from '../record/run-record.type';

interface SplitList {
  id: string;
  name: string;
  splits: SplitDef[];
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

export type { SplitList, SplitRow };
