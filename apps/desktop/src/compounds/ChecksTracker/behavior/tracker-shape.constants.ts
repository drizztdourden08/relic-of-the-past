/* @layer renderer-components @kind constants */
import type { TrackerShape } from '../ChecksTracker.type';

const NARROW_WIDTH = 576;
const SHORT_WIDTH = 340;
const CARD_MIN_WIDTH = 200;
const CARD_GAP = 4;
const LEVEL_INDENT = 20;
const ROW_RESERVE = 48;
const FIRST_SHAPE: TrackerShape = { narrow: false, short: false, columns: 1 };

export { CARD_GAP, CARD_MIN_WIDTH, FIRST_SHAPE, LEVEL_INDENT, NARROW_WIDTH, ROW_RESERVE, SHORT_WIDTH };
