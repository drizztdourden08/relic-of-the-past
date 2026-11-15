/* @layer renderer-lib @kind constants */
import type { StartupOptions } from './startup-options.type';

const DEFAULT_STARTUP_OPTIONS: StartupOptions = {
  profile: null,
  startGame: false,
  fullscreen: false,
  load: { kind: 'none' },
};

const PROFILES_PICKER_ROUTE = 'profiles';

export { DEFAULT_STARTUP_OPTIONS, PROFILES_PICKER_ROUTE };
