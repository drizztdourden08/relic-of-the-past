/* @layer bridge-wasm @kind logic */
import type { AreaTiles } from '../../shadow-casting/area-tiles';
import { correctsSprites } from '../../shadow-casting/room-scene/corrects-sprites';

const inksOf = ({ cols, tileBase, withoutShadows }: AreaTiles): string => `${cols}/${tileBase}/${withoutShadows ? 1 : 0}/${correctsSprites() ? 1 : 0}`;

export { inksOf };
