/* @layer bridge-wasm @kind logic */
import type { AreaTiles } from '../../shadow-casting/area-tiles';

const inksOf = ({ cols, tileBase, withoutShadows }: AreaTiles): string => `${cols}/${tileBase}/${withoutShadows ? 1 : 0}`;

export { inksOf };
