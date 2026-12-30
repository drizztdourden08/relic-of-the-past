/* @layer bridge-wasm @kind logic */
import type { TileBox } from './scene-patch.type';

const inPixels = ({ left, top, right, bottom }: TileBox, size: number): TileBox => ({ left: left * size, top: top * size, right: right * size, bottom: bottom * size });

export { inPixels };
