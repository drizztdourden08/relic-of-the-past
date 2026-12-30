/* @layer bridge-wasm @kind constants */
const RIBBON_UNIFORMS = [
  'view', 'cover', 'coverAt', 'coverSide', 'hud', 'hudAt', 'layers', 'hasLayers', 'deep', 'pale', 'time', 'from', 'ahead', 'total', 'grow', 'fade', 'strength', 'light', 'move', 'grain', 'trail',
] as const;

const FLOAT_BYTES = 4;

const RIBBON_ATTRIBUTES = [['a_at', 2, 0], ['a_uv', 2, 2], ['a_side', 3, 4]] as const;

export { FLOAT_BYTES, RIBBON_ATTRIBUTES, RIBBON_UNIFORMS };
