/* @layer bridge-wasm @kind logic */
import { areaWords } from '../../hd-water/water-ground';
import type { AreaTiles } from '../../shadow-casting/area-tiles';
import type { TileMark } from './live-ground.type';

const markOf = (tiles: AreaTiles): TileMark => ({ words: areaWords(tiles), inks: `${tiles.cols}/${tiles.tileBase}/${tiles.withoutShadows ? 1 : 0}` });

export { markOf };
