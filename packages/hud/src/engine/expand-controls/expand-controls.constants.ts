/* @layer shared-hud @kind constants */
const DEFAULT_BOX = 16;
const DEFAULT_GAP = 2;
const DEFAULT_ROW_GAP = 1;

const PLAIN_SIZE = 1;

const USUAL_FILL = 0.75;

const NO_WAY = { x: 0, y: 0, dpad: 0, cross: 0 };

const SAME_LINE = 0.3;

const LEAN = { start: 0, center: 0.5, end: 1 } as const;

export { DEFAULT_BOX, DEFAULT_GAP, DEFAULT_ROW_GAP, LEAN, NO_WAY, PLAIN_SIZE, SAME_LINE, USUAL_FILL };
