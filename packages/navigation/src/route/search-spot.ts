/* @layer bridge-wasm @kind logic */
import type { SearchSpot } from './search-run.type';

const spotOf = (count: number, { node, asLink, room }: SearchSpot): number => node + count * (room * 2 + (asLink ? 1 : 0));

const spotAt = (count: number, spot: number): SearchSpot => {
  const layer = Math.floor(spot / count);
  return { node: spot % count, asLink: layer % 2 === 1, room: Math.floor(layer / 2) };
};

export { spotAt, spotOf };
