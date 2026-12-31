/* @layer renderer-stores @kind types */
import type { RunIndex, RunRecord } from '@rotp/run-record';

type RunRefusalKind = 'state-save' | 'state-load' | 'turbo' | 'round-state' | 'seed-missing';

interface RunRefusal {
  kind: RunRefusalKind;
  at: number;
}

interface RunStore {
  enabled: boolean;
  profileId: string | null;
  run: RunRecord | null;
  best: RunRecord | null;
  index: RunIndex;
  refusal: RunRefusal | null;
}

export type { RunRefusalKind, RunStore };
