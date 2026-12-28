/* @layer renderer-lib @kind logic */
import { LOOK_GLYPHS } from './look-glyphs.constants';
import type { PadLook } from './pad-art.type';

const padGlyphKey = (look: PadLook, position: string, icon: string): string => LOOK_GLYPHS[look]?.[position] ?? icon;

export { padGlyphKey };
