/* @layer renderer-components @kind constants */
import type { StatusTone } from '@drizztdourden08/tessera/primitives';
import type { StreamRouteState } from './StreamRouteRow.type';

const STATE_TONES: Readonly<Record<StreamRouteState, StatusTone>> = {
  off: 'neutral',
  starting: 'warning',
  ready: 'info',
  watched: 'success',
  error: 'danger',
};

export { STATE_TONES };
