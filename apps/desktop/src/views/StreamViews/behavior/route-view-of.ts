/* @layer renderer-components @kind logic */
import type { RouteStatus } from '@rotp/stream-views';
import type { RouteView, ServerPhase } from '../StreamViews.type';

const liveViewOf = (status: RouteStatus): RouteView =>
  status.state === 'watched' ? { state: 'watched', watchers: status.watchers } : { state: status.state, watchers: 0 };

const routeViewOf = (phase: ServerPhase, on: boolean, status: RouteStatus): RouteView => {
  if (!on || phase === 'off') return { state: 'off', watchers: 0 };
  if (phase === 'on') return liveViewOf(status);
  return { state: phase, watchers: 0 };
};

export { routeViewOf };
