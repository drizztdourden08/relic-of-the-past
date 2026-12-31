/* @layer bridge-wasm @kind logic */
import type { CoreCast } from '../../shadow-casting/core-frame';
import type { Point } from './ground-blades.type';

const edgeOf = (first: number, last: number, { size, view, before }: { size: number; view: number; before: number | null }): number => {
  if (last - first + 1 >= size) return first + view;
  const byFirst = first + view, byLast = last - size + 1 + view;
  if (before === null) return first === 0 ? byLast : byFirst;
  return Math.abs(byFirst - before) <= Math.abs(byLast - before) ? byFirst : byLast;
};

const trapPlace = ({ left, right, top, bottom }: CoreCast, size: number, { view, before }: { view: Point; before: Point | null }): Point => [
  edgeOf(left, right, { size, view: view[0], before: before?.[0] ?? null }), edgeOf(top, bottom, { size, view: view[1], before: before?.[1] ?? null }),
];

export { trapPlace };
