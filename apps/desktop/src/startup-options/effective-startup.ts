/* @layer renderer-lib @kind logic */
import { isAutomationLaunch } from '@drizztdourden08/brock-react';
import { isStartFullscreen } from '@app/launch-flags/is-start-fullscreen';
import { isStartGame } from '@app/launch-flags/is-start-game';
import { startProfileFlag } from '@app/launch-flags/start-profile/start-profile';
import { startStateFlag } from '@app/launch-flags/start-state/start-state';
import { DEFAULT_STARTUP_OPTIONS } from './startup-options.constants';
import type { EffectiveStartup, StartupOptions } from './startup-options.type';

const effectiveStartup = (options: StartupOptions): EffectiveStartup => {
  if (isAutomationLaunch()) return DEFAULT_STARTUP_OPTIONS;
  const load = startStateFlag() ?? options.load;
  return {
    profile: startProfileFlag() ?? options.profile,
    startGame: isStartGame() || options.startGame || load.kind !== 'none',
    fullscreen: isStartFullscreen() || options.fullscreen,
    load,
  };
};

export { effectiveStartup };
