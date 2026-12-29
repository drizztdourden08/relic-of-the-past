/* @layer shared-run @kind types */
import type { RunCounts, RunMark, RunRace, RunRecord, RunSlot, RunStatus } from '../record/run-record.type';
import type { SplitRow } from '../splits/split.type';

type RunViewStatus = RunStatus | 'none' | 'off';

interface RunView {
  status: RunViewStatus;
  runId: string | null;
  slot: RunSlot | null;
  realMs: number;
  gameMs: number;
  penaltyMs: number;
  rows: SplitRow[];
  counts: RunCounts;
  sittings: number;
  marks: RunMark[];
  code: string | null;
  seedName: string | null;
  race: RunRace | null;
  bestGapMs: number | null;
}

interface RunViewInput {
  run: RunRecord | null;
  best: RunRecord | null;
  now: number;
  enabled: boolean;
}

export type { RunView, RunViewInput, RunViewStatus };
