/* @layer shared-game @kind types */
import type { StateStampRun } from '@rotp/run-record';

interface KnownFormat {
  id: string;
  since: string;
  note: string;
}

interface StateStampMods {
  frame: number;
  seen: { place: number; sprites: readonly number[]; receipts: readonly number[] } | null;
  memory: Readonly<Record<string, string>>;
}

interface StateStamp {
  v: 1;
  app: string;
  formatId: string;
  at: number;
  dialog?: string;
  run?: StateStampRun;
  mods?: StateStampMods;
}

type Loadability =
  | { ok: true; stamp: StateStamp }
  | { ok: false; stamp: StateStamp | null; reason: 'format-mismatch' | 'not-a-state'; message: string };

export type { KnownFormat, Loadability, StateStamp, StateStampMods };
