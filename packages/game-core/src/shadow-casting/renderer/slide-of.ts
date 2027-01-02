/* @layer bridge-wasm @kind logic */
import type { SlidWall } from './slid-wall.type';

const slideOf = (slide: SlidWall | null): SlidWall => ({ box: slide?.box ?? [0, 0, 0, 0], by: slide?.by ?? 0 });

export { slideOf };
