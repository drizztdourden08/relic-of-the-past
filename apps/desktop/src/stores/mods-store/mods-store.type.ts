/* @layer renderer-stores @kind types */
import type { ModAbout, ModContent, ModHudValues, ModValue, ReadMod } from '@rotp/mods';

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
  about: Readonly<Record<string, ModAbout>>;
  contents: Readonly<Record<string, ModContent>>;
  packsOn: readonly string[];
  crashed: readonly string[] | null;
  running: readonly string[];
  stops: Readonly<Record<string, ModStop>>;
  values: Readonly<Record<string, ModValues>>;
  sent: Readonly<Record<string, unknown>>;
  hud: Readonly<Record<string, ModHudValues>>;
}

export type { AskedMods, ModStop, ModsState, ModValues };
