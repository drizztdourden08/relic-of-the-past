/* @layer bridge-wasm @kind logic */
import type { RouteLack } from './lack-of.type';
import { lockOf } from './lock-of';
import { GUESS, NEED_PREFIX } from './route.constants';

const lackOf = (needs: readonly string[]): RouteLack => {
  if (needs.includes(GUESS)) return 'not-yet';
  if (needs.some((need) => need.startsWith(NEED_PREFIX.money))) return 'money';
  return needs.length === 0 || lockOf(needs) !== null ? 'key' : 'work';
};

export { lackOf };
