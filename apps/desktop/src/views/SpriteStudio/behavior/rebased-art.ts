/* @layer renderer-components @kind logic */
import { samePixels } from './same-pixels';
import type { StudioArt } from './studio-art.type';

const changedSince = <T extends ArrayLike<number | string>>(saved: Record<string, T>, next: Record<string, T>): Record<string, T> =>
  Object.fromEntries(Object.entries(next).filter(([id, value]) => !samePixels(value, saved[id])));

const rebasedArt = (draft: StudioArt, saved: StudioArt, next: StudioArt): StudioArt => ({
  cells: { ...draft.cells, ...changedSince(saved.cells, next.cells) },
  rows: { ...draft.rows, ...changedSince(saved.rows, next.rows) },
});

export { rebasedArt };
