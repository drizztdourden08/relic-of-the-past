/* @layer renderer-stores @kind types */
import type { StartupOptions } from '@app/startup-options';

interface StartupOptionsStore {
  options: StartupOptions;
  loaded: boolean;
  load: () => Promise<StartupOptions>;
  patch: (change: Partial<StartupOptions>) => void;
}

export type { StartupOptionsStore };
