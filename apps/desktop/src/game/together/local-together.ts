/* @layer bridge-wasm @kind logic */
import { portFor } from '@rotp/hub-contracts';
import { startupFlag } from '@app/launch-flags/startup-flag';
import { openLocalChannel } from './open-local-channel';
import { startTogether } from './start-together';

let stop: (() => void) | null = null;

const stopLocalTogether = (): void => {
  stop?.();
  stop = null;
};

const startLocalTogether = (): void => {
  const name = startupFlag('play-together');
  if (!import.meta.env.DEV || typeof name !== 'string') return;
  stopLocalTogether();
  stop = startTogether(openLocalChannel(portFor('together')), name);
};

export { startLocalTogether, stopLocalTogether };
