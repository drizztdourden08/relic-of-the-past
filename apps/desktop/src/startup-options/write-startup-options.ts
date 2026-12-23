/* @layer renderer-lib @kind logic */
import { updateAppState } from '@drizztdourden08/brock-react';
import type { StartupAppState } from './startup-app-state.type';
import type { StartupOptions } from './startup-options.type';

const writeStartupOptions = async (options: StartupOptions): Promise<void> => {
  await updateAppState((state): StartupAppState => ({ ...state, startup: options }));
};

export { writeStartupOptions };
