/* @layer renderer-lib @kind logic */
import { getAppState } from '@drizztdourden08/brock-react';
import { DEFAULT_STARTUP_OPTIONS } from './startup-options.constants';
import type { StartupOptions } from './startup-options.type';
import type { StartupAppState } from './startup-app-state.type';

const readStartupOptions = async (): Promise<StartupOptions> => {
  const state: StartupAppState = await getAppState();
  return { ...DEFAULT_STARTUP_OPTIONS, ...state.startup };
};

export { readStartupOptions };
