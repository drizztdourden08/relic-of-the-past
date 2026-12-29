/* @layer renderer-lib @kind logic */
import { SETUP_OPTIONS_MAX } from '@drizztdourden08/archipelia-lobby-protocol';
import type { LobbySetup } from '@drizztdourden08/archipelia-lobby-protocol';
import { baselineValues } from '@rotp/randomizer';
import type { RaceSetup } from '@rotp/run-record';

const changedOptions = (options: RaceSetup['options']): LobbySetup['options'] => {
  const changed = Object.entries(options ?? {}).filter(([name, value]) => value !== baselineValues[name]).map(([name, value]) => ({ name, value }));
  return changed.length > SETUP_OPTIONS_MAX ? [] : changed;
};

export { changedOptions };
