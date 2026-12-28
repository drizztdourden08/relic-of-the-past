/* @layer renderer-components @kind logic */
import type { TrackerShape } from '../ChecksTracker.type';

const sameShape = (a: TrackerShape, b: TrackerShape): boolean =>
  a.narrow === b.narrow && a.short === b.short && a.columns === b.columns;

export { sameShape };
