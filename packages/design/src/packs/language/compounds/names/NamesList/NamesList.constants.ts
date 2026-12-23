/* @layer renderer-components @kind constants */
import type { NameFitTone, NameRowState } from '../names.type';

const STATE_TONES: Record<NameRowState, NameFitTone> = {
  original: 'neutral',
  changed: 'info',
  problem: 'danger',
  unused: 'neutral',
  absent: 'warning',
};

export { STATE_TONES };
