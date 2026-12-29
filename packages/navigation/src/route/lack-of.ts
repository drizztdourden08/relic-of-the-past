/* @layer bridge-wasm @kind logic */
import { doorNeed } from './door-need';
import type { RouteLack } from './lack-of.type';
import { BIG_KEY, NEED_PREFIX, SMALL_KEY } from './route.constants';

const isKeyDoor = (need: string): boolean => {
  const kind = doorNeed(need)?.kind;
  return kind === SMALL_KEY || kind === BIG_KEY;
};

const lackOf = (needs: readonly string[]): RouteLack => {
  if (needs.some((need) => need.startsWith(NEED_PREFIX.money))) return 'money';
  return needs.length === 0 || needs.some(isKeyDoor) ? 'key' : 'work';
};

export { lackOf };
