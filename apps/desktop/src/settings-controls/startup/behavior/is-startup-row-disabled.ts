/* @layer renderer-app @kind logic */
import type { StartupOptions } from '@app/startup-options';
import type { StartupRowKey } from '../startup.type';

const isStartupRowDisabled = (key: StartupRowKey, options: StartupOptions): boolean => {
  if (key === 'startupQuickSlot') return options.load.kind !== 'quick';
  if (key === 'startupSaveName') return options.load.kind !== 'named';
  if (key === 'startupStartGame') return options.load.kind !== 'none';
  return false;
};

export { isStartupRowDisabled };
