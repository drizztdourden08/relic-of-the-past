/* @layer bridge-wasm @kind logic */
import { doorNeed } from './door-need';
import { lockKind } from './lock-kind';
import type { RouteLock } from './lock-of.type';
import { BIG_KEY, SMALL_KEY } from './route.constants';
import type { Possessions } from './route.type';

const lockOf = (needs: readonly string[], has: Pick<Possessions, 'oneLockPerDoor'> = {}): RouteLock | null => {
  const door = needs.map(doorNeed).find((need) => need?.kind === SMALL_KEY || need?.kind === BIG_KEY);
  return door ? { room: Number.parseInt(door.key, 10), palace: door.palace, isBig: lockKind(door, has) === BIG_KEY } : null;
};

export { lockOf };
