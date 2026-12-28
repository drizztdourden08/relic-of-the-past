/* @layer shared-game @kind types */
import type { StateStampRun } from '@rotp/run-record';

interface KnownFormat {
  id: string;
  since: string;
  note: string;
}

interface StateStamp {
  v: 1;
  app: string;
  formatId: string;
  at: number;
  dialog?: string;
  run?: StateStampRun;
}

type Loadability =
  | { ok: true; stamp: StateStamp }
  | { ok: false; stamp: StateStamp | null; reason: 'format-mismatch' | 'not-a-state'; message: string };

export type { KnownFormat, Loadability, StateStamp };
