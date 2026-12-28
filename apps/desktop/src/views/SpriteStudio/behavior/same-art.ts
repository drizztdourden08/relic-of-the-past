/* @layer renderer-components @kind logic */
import { samePixels } from './same-pixels';
import type { StudioArt } from './studio-art.type';

const sameRecord = <T extends ArrayLike<number | string>>(one: Record<string, T>, other: Record<string, T>): boolean =>
  Object.entries(one).every(([id, value]) => samePixels(value, other[id]));

const sameArt = (one: StudioArt, other: StudioArt): boolean =>
  sameRecord(one.cells, other.cells) && sameRecord(one.rows, other.rows);

export { sameArt };
