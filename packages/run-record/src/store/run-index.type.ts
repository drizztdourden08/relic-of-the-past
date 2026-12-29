/* @layer shared-run @kind types */
import type { RunMark, RunSlot, RunStatus } from '../record/run-record.type';

interface SlotRun {
  runId: string | null;
  fingerprint: number;
}

interface RunSummary {
  id: string;
  slot: RunSlot;
  status: RunStatus;
  startedAt: number;
  realMs: number;
  gameMs: number;
  seedName: string | null;
  marks: RunMark[];
  code: string | null;
  race?: string;
}

interface RunIndex {
  slots: Partial<Record<RunSlot, SlotRun>>;
  runs: RunSummary[];
}

export type { RunIndex, RunSummary, SlotRun };
