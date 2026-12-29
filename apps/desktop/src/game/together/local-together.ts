/* @layer bridge-wasm @kind logic */
import { portFor } from '@rotp/hub-contracts';
import { startupFlag } from '@app/launch-flags/startup-flag';
import { hideAndSeek, splitLink } from '../hide-and-seek';
import { openLocalChannel } from './open-local-channel';
import { startTogether } from './start-together';

const createLocalTogether = () => {
  let leave: (() => void) | null = null;

  const stop = (): void => {
    hideAndSeek.stop();
    leave?.();
    leave = null;
  };

  const start = (): void => {
    const name = startupFlag('play-together');
    if (!import.meta.env.DEV || typeof name !== 'string') return;
    stop();
    const { together, hide } = splitLink(openLocalChannel(portFor('together')));
    leave = startTogether(together, name);
    hideAndSeek.start(hide, name);
  };

  return { start, stop };
};

const localTogether = createLocalTogether();

export { localTogether };
