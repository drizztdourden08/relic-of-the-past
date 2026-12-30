/* @layer bridge-wasm @kind logic */
import { TILE_PX } from '../area-tiles';
import type { FoundObject } from '../object-finding';

const ownerOf = (screenId: number, objects: readonly FoundObject[], at: { x: number; y: number }): string =>
  objects.find(({ object, x, y }) => at.x >= x && at.y >= y && at.x < x + object.cols * TILE_PX && at.y < y + object.rows * TILE_PX)?.key ?? `area ${String(screenId)}`;

export { ownerOf };
