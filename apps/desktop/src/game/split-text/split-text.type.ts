/* @layer renderer-app @kind types */
import type { RunEventId } from '@rotp/run-record';

type SplitEventGroup = 'prizes' | 'items' | 'story' | 'areas' | 'fairies' | 'manual';

interface SplitEventOption {
  event: RunEventId;
  group: SplitEventGroup;
  label: string;
}

interface NamedSplit {
  id: string;
  name: string | null;
  event: RunEventId;
}

type SplitClock = 'real' | 'game';

type SplitLinePace = 'ahead' | 'behind' | 'none';

interface SplitLine {
  id: string;
  name: string;
  gap: string | null;
  time: string | null;
  pace: SplitLinePace;
  reached: boolean;
}

export type { NamedSplit, SplitClock, SplitEventGroup, SplitEventOption, SplitLine, SplitLinePace };
