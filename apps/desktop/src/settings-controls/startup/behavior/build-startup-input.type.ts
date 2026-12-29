/* @layer renderer-app @kind types */
import type { StartupOptions } from '@app/startup-options';
import type { TextOf } from '../../settings-controls.type';
import type { StartupRowKey } from '../startup.type';

interface StartupInputContext {
  key: StartupRowKey;
  options: StartupOptions;
  patch: (change: Partial<StartupOptions>) => void;
  profiles: readonly { id: string; name: string }[];
  saveNames: readonly string[];
  streaming: boolean;
  text: TextOf;
}

export type { StartupInputContext };
