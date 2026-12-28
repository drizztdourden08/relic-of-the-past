/* @layer renderer-lib @kind constants */
import type { PadLook } from './pad-art.type';

const BLANK_PAD_GLYPH = 'generic-btn-circle';

const LOOK_GLYPHS: Readonly<Partial<Record<PadLook, Readonly<Partial<Record<string, string>>>>>> = {
  playstation: { BACK: 'ps-create', GUIDE: BLANK_PAD_GLYPH, MISC1: BLANK_PAD_GLYPH },
  generic: Object.fromEntries(
    ['NORTH', 'WEST', 'EAST', 'SOUTH', 'BACK', 'START', 'GUIDE', 'MISC1'].map((position) => [position, BLANK_PAD_GLYPH]),
  ),
};

export { BLANK_PAD_GLYPH, LOOK_GLYPHS };
