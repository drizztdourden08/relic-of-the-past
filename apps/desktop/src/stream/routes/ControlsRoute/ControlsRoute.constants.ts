/* @layer renderer-app @kind constants */
import type { ControlsPrefs } from '@app/views/ControlsWidget';
import type { LeastRoom } from '../../stream.type';

const LEAST_ROOM: Readonly<Record<ControlsPrefs['view'], LeastRoom>> = {
  mapping: { width: 280, height: 160 },
  controller: { width: 540, height: 330 },
  compact: { width: 110, height: 58 },
};

export { LEAST_ROOM };
