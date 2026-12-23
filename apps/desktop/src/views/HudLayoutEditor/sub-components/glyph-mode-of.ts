/* @layer renderer-components @kind logic */
import type { GlyphMode, GlyphSpec } from './GlyphContent.type';

const glyphModeOf = (spec: GlyphSpec): GlyphMode => {
  if (spec.slot !== undefined) return 'slot';
  if (spec.press !== undefined) return 'press';
  return spec.position === undefined ? 'entry' : 'position';
};

export { glyphModeOf };
