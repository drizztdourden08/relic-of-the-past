/* @layer renderer-components @kind types */
import type { RunRecord, RunSummary } from '@rotp/run-record';

interface RunHistoryProps {
  profileId: string;
}

interface RunHistoryRowProps {
  profileId: string;
  run: RunSummary;
  narrow: boolean;
  onShow: (runId: string) => void;
}

interface ShownRun {
  run: RunRecord | null;
  show: (runId: string) => void;
  close: () => void;
}

export type { RunHistoryProps, RunHistoryRowProps, ShownRun };
