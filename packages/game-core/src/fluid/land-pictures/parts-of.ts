/* @layer bridge-wasm @kind logic */
import { VIEW } from '../places/places.constants';
import type { Rect } from '../places/places.type';
import { ABOVE } from './land-pictures.constants';

const starts = (from: number, size: number, step: number): readonly number[] => Array.from({ length: Math.ceil(size / step) }, (_, at) => from + at * step);

const partsOf = ({ x, y, width, height: whole }: Rect): Rect[] => {
  const height = VIEW.height + 2 * ABOVE;
  return starts(y, whole, height).map((top) => ({ x, y: top, width, height }));
};

export { partsOf };
