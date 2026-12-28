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

export type { NamedSplit, SplitEventGroup, SplitEventOption };
