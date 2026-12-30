/* @layer bridge-wasm @kind logic */
import type { AreaPixels } from '../area-tiles';
import type { TileBox } from './scene-patch.type';

const isMeeting = (one: TileBox, other: TileBox): boolean => one.left < other.right && one.right > other.left && one.top < other.bottom && one.bottom > other.top;

const around = (boxes: readonly TileBox[]): TileBox => ({
  left: Math.min(...boxes.map(({ left }) => left)), top: Math.min(...boxes.map(({ top }) => top)),
  right: Math.max(...boxes.map(({ right }) => right)), bottom: Math.max(...boxes.map(({ bottom }) => bottom)),
});

const grown = ({ left, top, right, bottom }: TileBox, by: number, { cols, rows }: Pick<AreaPixels, 'cols' | 'rows'>): TileBox => ({
  left: Math.max(0, left - by), top: Math.max(0, top - by), right: Math.min(cols, right + by), bottom: Math.min(rows, bottom + by),
});

export { around, grown, isMeeting };
