/* @layer bridge-wasm @kind logic */
import { CAVE_TILES, WALL } from './ground-walls.constants';

const caveWallOf = (mark: string): number => CAVE_TILES.get(mark) ?? WALL.none;

export { caveWallOf };
