/* @layer renderer-lib @kind logic */
import { isAutomationLaunch } from '@drizztdourden08/brock-react';
import { isStartFullscreen } from '@app/launch-flags/is-start-fullscreen';
import { isStartGame } from '@app/launch-flags/is-start-game';
import { startProfileFlag } from '@app/launch-flags/start-profile/start-profile';
import { startStateFlag } from '@app/launch-flags/start-state/start-state';
import { DEFAULT_STARTUP_OPTIONS } from './startup-options.constants';
import type { EffectiveStartup, StartupOptions } from './startup-options.type';

const effectiveStartup = (options: StartupOptions): EffectiveStartup => {
  const automation = isAutomationLaunch();
  const saved = automation ? DEFAULT_STARTUP_OPTIONS : options;
  const load = startStateFlag() ?? saved.load;
  return {
    profile: startProfileFlag() ?? saved.profile,
    startGame: isStartGame() || saved.startGame || load.kind !== 'none',
    fullscreen: !automation && (isStartFullscreen() || saved.fullscreen),
    load,
  };
};

export { effectiveStartup };
