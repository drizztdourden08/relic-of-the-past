/* @layer electron-main @kind logic */
import { STREAM_ROUTES } from '@rotp/stream-views';
import type { RouteId, RouteStatus, ServerFault, ServerStatus, StreamClient } from '@rotp/stream-views';
import type { Listener } from './open-listener';
import type { ServerConfig } from './server.type';

interface StatusParts {
  config: ServerConfig;
  loopback: Listener;
  network: ReadonlyMap<string, Listener>;
  clients: readonly StreamClient[];
}

const faultOf = ({ state }: Listener): ServerFault | null => {
  if (state.refused === null) return null;
  return state.refused === 'port-in-use' ? 'port-in-use' : 'server-stopped';
};

const routeStatus = (on: boolean, fault: ServerFault | null, watchers: number): RouteStatus => {
  if (!on) return { state: 'off' };
  if (fault) return { state: 'error', reason: fault };
  return watchers > 0 ? { state: 'watched', watchers } : { state: 'ready' };
};

const statusOf = ({ config, loopback, network, clients }: StatusParts): ServerStatus => {
  const fault = faultOf(loopback);
  const { port, routes, loopbackAddress, networkAddresses, networkKey } = config;
  const entries = STREAM_ROUTES.map(({ id, path }) => {
    const watchers = clients.filter((client) => client.path === path).length;
    return [id, routeStatus(routes[id].on, fault, watchers)] as const;
  });
  return {
    running: loopback.state.listening,
    address: loopback.state.listening ? `http://${loopbackAddress}:${port}` : null,
    fault,
    routes: Object.fromEntries(entries) as Record<RouteId, RouteStatus>,
    network: {
      on: networkKey !== null,
      addresses: networkAddresses.map(({ address, interface: name }) => ({
        address,
        interface: name,
        origin: `http://${address}:${port}`,
        listening: network.get(address)?.state.listening ?? false,
        refused: network.get(address)?.state.refused ?? null,
      })),
    },
    clients,
  };
};

export { statusOf };
