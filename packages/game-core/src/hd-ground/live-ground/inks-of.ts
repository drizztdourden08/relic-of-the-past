/* @layer bridge-wasm @kind logic */
import type { AreaTiles } from '../../shadow-casting/area-tiles';
import { environmentSpriteParts } from '../../shadow-casting/room-scene/environment-sprite-parts';

const inksOf = ({ cols, tileBase, withoutShadows }: AreaTiles): string => `${cols}/${tileBase}/${withoutShadows ? 1 : 0}/${environmentSpriteParts()}`;

export { inksOf };
