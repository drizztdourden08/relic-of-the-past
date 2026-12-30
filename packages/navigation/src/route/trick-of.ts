/* @layer bridge-wasm @kind logic */
import { NEED_PREFIX } from './route.constants';
import type { RouteLeg } from './route.type';

const trickOf = ({ exit }: RouteLeg): string | null =>
  exit?.way?.needs?.find((need) => need.startsWith(NEED_PREFIX.trick))?.slice(NEED_PREFIX.trick.length) ?? null;

export { trickOf };
