/* @layer bridge-wasm @kind logic */
import type { SearchSpot } from './search-run.type';

const spotOf = (count: number, { node, asLink, room }: SearchSpot): number => node + count * (room * 2 + (asLink ? 1 : 0));

export { spotOf };
