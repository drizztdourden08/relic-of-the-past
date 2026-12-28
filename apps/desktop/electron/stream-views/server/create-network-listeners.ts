/* @layer electron-main @kind logic */
import { openListener } from './open-listener';
import type { Listener } from './open-listener';
import type { ServerConfig } from './server.type';
import type { ServerState } from './server-state.type';

const createNetworkListeners = (port: number, state: ServerState, onState: () => void) => {
  const open = new Map<string, Listener>();

  const sync = ({ networkKey, networkAddresses }: ServerConfig): void => {
    const wanted = networkKey === null ? [] : networkAddresses.map(({ address }) => address);
    for (const [address, listener] of open) {
      if (wanted.includes(address)) continue;
      listener.close();
      open.delete(address);
    }
    for (const address of wanted) {
      if (open.has(address)) continue;
      const scope = { from: 'network', hosts: [`${address}:${port}`] } as const;
      open.set(address, openListener({ address, port, scope, onState }, state));
    }
  };

  const close = (): void => {
    for (const listener of open.values()) listener.close();
    open.clear();
  };

  return { open, sync, close };
};

export { createNetworkListeners };
