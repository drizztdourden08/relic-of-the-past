/* @layer renderer-components @kind logic */
import type { ServerStatus, StreamViewsSettings } from '@rotp/stream-views';
import type { ServerPhase } from '../StreamViews.type';

const phaseOf = (settings: StreamViewsSettings, status: ServerStatus): ServerPhase => {
  if (!settings.enabled) return 'off';
  if (status.fault !== null) return 'error';
  return status.running ? 'on' : 'starting';
};

export { phaseOf };
