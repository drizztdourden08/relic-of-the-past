/* @layer bridge-wasm @kind logic */
import type { AreaPixels } from '../area-tiles';
import type { TileBox } from './scene-patch.type';

const grownBox = ({ left, top, right, bottom }: TileBox, by: number, { cols, rows }: Pick<AreaPixels, 'cols' | 'rows'>): TileBox => ({
  left: Math.max(0, left - by), top: Math.max(0, top - by), right: Math.min(cols, right + by), bottom: Math.min(rows, bottom + by),
});

export { grownBox };
