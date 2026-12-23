/* @layer renderer-components @kind constants */
import type { StagePan } from './stage-view.type';

const ZOOM_MIN = 1;
const ZOOM_MAX = 8;
const ZOOM_LEVELS: readonly number[] = [1, 2, 3, 4, 5, 6, 7, 8];
const MIN_FIT = 0.25;
const RULER_STEPS: readonly number[] = [8, 16, 32, 64, 128];
const RULER_LABEL_ROOM = 44;
const MINOR_PER_MAJOR = 4;
const MIDDLE_BUTTON = 1;
const EDGE_ROOM = 12;
const CENTRED: StagePan = { x: 0, y: 0 };

export { CENTRED, EDGE_ROOM, MIDDLE_BUTTON, MINOR_PER_MAJOR, MIN_FIT, RULER_LABEL_ROOM, RULER_STEPS, ZOOM_LEVELS, ZOOM_MAX, ZOOM_MIN };
