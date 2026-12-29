/* @layer renderer-lib @kind logic */
import { hostApi } from '@drizztdourden08/brock-react';
import { createBrowserSocket } from '@drizztdourden08/brock-randomizer/archipelago';
import type { ArchipelagoSocket } from '@drizztdourden08/brock-randomizer/archipelago';
import { SOCKET_REFUSED } from './race-lobby.constants';
import type { SocketEars } from './race-lobby.type';

const quietly = (sent: Promise<unknown>): void => {
  sent.catch(() => undefined);
};

const lobbySocket = (url: string): ArchipelagoSocket => {
  const api = hostApi()?.randomizer?.lobbySocket;
  if (api === undefined) return createBrowserSocket(url);
  const id = `race-${crypto.randomUUID()}`;
  const ears: SocketEars = {};
  const stop = api.onEvent((event) => {
    if (event.id !== id) return;
    if (event.kind === 'open') ears.open?.();
    if (event.kind === 'message') ears.message?.(event.text);
    if (event.kind !== 'close') return;
    stop();
    ears.close?.(event.code);
  });
  api.open(id, url).catch(() => {
    stop();
    ears.close?.(SOCKET_REFUSED);
  });
  return {
    send: (data) => quietly(api.send(id, data)),
    close: () => quietly(api.close(id)),
    onOpen: (heard) => { ears.open = heard; },
    onMessage: (heard) => { ears.message = heard; },
    onClose: (heard) => { ears.close = heard; },
  };
};

export { lobbySocket };
