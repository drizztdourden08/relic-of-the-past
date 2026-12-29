/* @layer bridge-wasm @kind logic */
import { portFor } from '@rotp/hub-contracts';
import { startupFlag } from '@app/launch-flags/startup-flag';
import { openLocalChannel } from './open-local-channel';
import { startTogether } from './start-together';

const createLocalTogether = () => {
  let leave: (() => void) | null = null;

  const stop = (): void => {
    leave?.();
    leave = null;
  };

  const start = (): void => {
    const name = startupFlag('play-together');
    if (!import.meta.env.DEV || typeof name !== 'string') return;
    stop();
    leave = startTogether(openLocalChannel(portFor('together')), name);
  };

  return { start, stop };
};

const localTogether = createLocalTogether();

export { localTogether };
