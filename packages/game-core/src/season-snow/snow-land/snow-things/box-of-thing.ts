/* @layer bridge-wasm @kind logic */
import { TILE_PX } from '../../../shadow-casting/area-tiles';
import type { FoundObject } from '../../../shadow-casting/object-finding';

const boxOfThing = ({ x, y, object }: FoundObject): { x: number; y: number; width: number; height: number } => ({ x, y, width: object.cols * TILE_PX, height: object.rows * TILE_PX });

const cellInside = ({ width, height }: { width: number; height: number }, x: number, y: number): number => (x < 0 || y < 0 || x >= width || y >= height ? -1 : y * width + x);

export { boxOfThing, cellInside };
