/* @layer renderer-components @kind logic */
import type { SpecOf } from '../element-spec.type';
import type { GlyphMode } from './glyph-mode-of.type';

const glyphModeOf = (spec: SpecOf<'glyph'>): GlyphMode => {
  if (spec.slot !== undefined) return 'slot';
  if (spec.press !== undefined) return 'press';
  return spec.position === undefined ? 'entry' : 'position';
};

export { glyphModeOf };
