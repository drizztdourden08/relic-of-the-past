/* @layer renderer-stores @kind constants */
const UNDO_DEPTH = 20;

const DEFAULT_HEIGHT_LEVELS = [
  { label: 'heightLevels.low', value: 0.25 },
  { label: 'heightLevels.mid', value: 0.5 },
  { label: 'heightLevels.high', value: 0.75 },
  { label: 'heightLevels.wall', value: 1.0 },
];

export { DEFAULT_HEIGHT_LEVELS, UNDO_DEPTH };
