/* @layer renderer-components @kind logic */
import { SNAP_REACH } from './stage-drag.constants';

const edgesOf = (start: number, size: number): number[] => [start, start + size / 2, start + size];

const snapShift = (start: number, size: number, guides: readonly (readonly [number, number])[]): number => {
  const own = edgesOf(start, size);
  const gaps = guides.flatMap(([at, span]) => edgesOf(at, span).flatMap((guide) => own.map((edge) => guide - edge)));
  const nearest = gaps.reduce((best, gap) => (Math.abs(gap) < Math.abs(best) ? gap : best), Number.POSITIVE_INFINITY);
  return Math.abs(nearest) <= SNAP_REACH ? nearest : 0;
};

export { snapShift };
