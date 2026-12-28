/* @layer renderer-components @kind types */
import type { RunSummary } from '@rotp/run-record';

interface RunHistoryProps {
  profileId: string;
}

interface RunHistoryRowProps {
  profileId: string;
  run: RunSummary;
}

export type { RunHistoryProps, RunHistoryRowProps };
