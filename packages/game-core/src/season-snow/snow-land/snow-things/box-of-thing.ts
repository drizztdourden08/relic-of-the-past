/* @layer bridge-wasm @kind logic */
import { TILE_PX } from '../../../shadow-casting/area-tiles';
import type { FoundObject } from '../../../shadow-casting/object-finding';

const boxOfThing = ({ x, y, object }: FoundObject): { x: number; y: number; width: number; height: number } => ({ x, y, width: object.cols * TILE_PX, height: object.rows * TILE_PX });

export { boxOfThing };
