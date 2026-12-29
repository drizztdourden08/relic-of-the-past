/* @layer shared-config @kind logic */
import type { RouteId } from '../route/route.type';
import { STREAM_ROUTES } from '../route/routes.constants';
import type { RouteStatus, ServerFault, ServerStatus } from './status.type';

const stoppedStatus = (fault: ServerFault | null = null): ServerStatus => {
  const state: RouteStatus = fault ? { state: 'error', reason: fault } : { state: 'off' };
  return {
    running: false,
    address: null,
    fault,
    routes: Object.fromEntries(STREAM_ROUTES.map(({ id }) => [id, state])) as Record<RouteId, RouteStatus>,
    network: { on: false, addresses: [] },
    clients: [],
  };
};

export { stoppedStatus };
