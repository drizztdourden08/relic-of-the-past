/* @layer renderer-stores @kind types */
import type { ModValue, ReadMod } from '@rotp/mods';

type ModStop = { kind: 'fault' | 'unknown-page'; detail: string } | { kind: 'silent' } | { kind: 'too-slow' };

type ModValues = Readonly<Record<string, ModValue>>;

interface AskedMods {
  profileId: string;
  ids: readonly string[];
}

interface ModsState {
  asked: AskedMods | null;
  read: boolean;
  language: string;
  found: readonly ReadMod[];
  running: readonly string[];
  stops: Readonly<Record<string, ModStop>>;
  values: Readonly<Record<string, ModValues>>;
  sent: Readonly<Record<string, unknown>>;
}

export type { AskedMods, ModStop, ModsState, ModValues };
