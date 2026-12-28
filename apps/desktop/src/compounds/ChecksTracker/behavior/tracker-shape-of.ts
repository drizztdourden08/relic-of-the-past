/* @layer renderer-components @kind logic */
import type { TrackerShape } from '../ChecksTracker.type';
import { CARD_GAP, CARD_MIN_WIDTH, LEVEL_INDENT, NARROW_WIDTH, ROW_RESERVE, SHORT_WIDTH } from './tracker-shape.constants';

const trackerShapeOf = (width: number, depth: number): TrackerShape => {
  const room = width - ROW_RESERVE - depth * LEVEL_INDENT;
  const columns = Math.max(1, Math.floor((room + CARD_GAP) / (CARD_MIN_WIDTH + CARD_GAP)));
  return { narrow: width < NARROW_WIDTH, short: width < SHORT_WIDTH, columns };
};

export { trackerShapeOf };
