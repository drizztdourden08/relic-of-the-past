/* @layer electron-main @kind logic */
import { stoppedStatus } from '@rotp/stream-views';
import type { ServerStatus } from '@rotp/stream-views';
import { forkServer } from './fork-server';
import type { ServerChild } from './fork-server';
import type { HostDeps } from './host.type';

const createServerRunner = ({ port, onStatus, log }: Pick<HostDeps, 'port' | 'onStatus' | 'log'>) => {
  const state: { child: ServerChild | null; status: ServerStatus } = { child: null, status: stoppedStatus() };

  const halt = (status: ServerStatus): void => {
    const { child } = state;
    state.child = null;
    child?.kill();
    state.status = status;
    onStatus(status);
  };

  const takeStatus = (child: ServerChild, status: ServerStatus): void => {
    if (state.child !== child) return;
    if (status.fault === 'port-in-use') {
      log(`[stream views] port ${port} is in use`, 'warn');
      halt(stoppedStatus('port-in-use'));
      return;
    }
    state.status = status;
    onStatus(status);
  };

  const fork = (): ServerChild => {
    const child: ServerChild = forkServer({
      onStatus: (status) => takeStatus(child, status),
      onExit: () => {
        if (state.child !== child) return;
        log('[stream views] the server process stopped', 'warn');
        halt(stoppedStatus('server-stopped'));
      },
    });
    return child;
  };

  const ensure = (): ServerChild => {
    state.child ??= fork();
    return state.child;
  };

  return { ensure, halt, child: (): ServerChild | null => state.child, status: (): ServerStatus => state.status };
};

export { createServerRunner };
