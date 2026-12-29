/* @layer bridge-wasm @kind logic */
import { doorNeed } from './door-need';
import type { RouteLock } from './lock-of.type';
import { BIG_KEY, SMALL_KEY } from './route.constants';

const lockOf = (needs: readonly string[]): RouteLock | null => {
  const door = needs.map(doorNeed).find((need) => need?.kind === SMALL_KEY || need?.kind === BIG_KEY);
  return door ? { room: Number.parseInt(door.key, 10), palace: door.palace, isBig: door.kind === BIG_KEY } : null;
};

export { lockOf };
