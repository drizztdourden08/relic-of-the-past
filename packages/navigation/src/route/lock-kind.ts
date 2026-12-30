/* @layer bridge-wasm @kind logic */
import type { DoorNeed } from './door-need.type';
import { BIG_KEY, SMALL_KEY } from './route.constants';
import type { Possessions } from './route.type';
import { TWO_LOCK_DOORS } from './two-lock-doors.constants';

const lockKind = ({ key, kind }: DoorNeed, { oneLockPerDoor }: Pick<Possessions, 'oneLockPerDoor'>): string =>
  (oneLockPerDoor === true && kind === SMALL_KEY && TWO_LOCK_DOORS.has(key) ? BIG_KEY : kind);

export { lockKind };
