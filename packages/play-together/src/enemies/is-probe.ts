/* @layer shared-together @kind logic */
import { COLUMN, PROBE_TYPE, SLOTS } from './enemies.constants';

const isProbe = (block: Uint8Array, slot: number): boolean =>
  block[COLUMN.type * SLOTS + slot] === PROBE_TYPE && block[COLUMN.c * SLOTS + slot] !== 0;

export { isProbe };
