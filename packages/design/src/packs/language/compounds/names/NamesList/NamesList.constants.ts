/* @layer renderer-components @kind constants */
import type { TableColumn } from '@drizztdourden08/tessera/data';
import type { NameFitTone, NameRowState } from '../names.type';

const STATE_TONES: Record<NameRowState, NameFitTone> = {
  original: 'neutral',
  changed: 'info',
  problem: 'danger',
  unused: 'neutral',
  absent: 'warning',
};

const FULL_COLUMNS: readonly TableColumn[] = [
  { path: 'label', width: 192 },
  { path: 'value', grow: true },
  { path: 'category', width: 104 },
  { path: 'menu', width: 128 },
  { path: 'lines', width: 112 },
  { path: 'state', width: 120 },
];

const COMPACT_COLUMNS: readonly TableColumn[] = [
  { path: 'label', grow: true },
  { path: 'value', grow: true },
];

export { COMPACT_COLUMNS, FULL_COLUMNS, STATE_TONES };
