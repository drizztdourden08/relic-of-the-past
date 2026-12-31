/* @layer bridge-wasm @kind logic */
import { areaWords } from '../../hd-water/water-ground';
import type { AreaTiles } from '../../shadow-casting/area-tiles';
import { inksOf } from './inks-of';
import type { TileMark } from './live-ground.type';

const markOf = (tiles: AreaTiles): TileMark => ({ words: areaWords(tiles), inks: inksOf(tiles) });

export { markOf };
