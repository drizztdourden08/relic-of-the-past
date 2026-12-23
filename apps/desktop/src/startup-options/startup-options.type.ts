/* @layer renderer-lib @kind types */
type StartupLoad =
  | { kind: 'none' }
  | { kind: 'quick'; slot: number }
  | { kind: 'named'; name: string }
  | { kind: 'auto' };

interface StartupOptions {
  profile: string | null;
  startGame: boolean;
  fullscreen: boolean;
  load: StartupLoad;
}

type EffectiveStartup = StartupOptions;

export type { EffectiveStartup, StartupLoad, StartupOptions };
