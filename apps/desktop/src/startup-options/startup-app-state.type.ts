/* @layer renderer-lib @kind types */
import type { AppState } from '@drizztdourden08/brock-core';
import type { StartupOptions } from './startup-options.type';

interface StartupAppState extends AppState {
  startup?: Partial<StartupOptions>;
}

export type { StartupAppState };
