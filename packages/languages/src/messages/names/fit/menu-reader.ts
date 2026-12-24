/* @layer shared-game @kind logic */
import { MENU_GLYPH } from './fit-menu-name.constants';
import type { GlyphReader } from './glyph-reader.type';

const menuReader: GlyphReader = (text, at) => (MENU_GLYPH.test(text.charAt(at)) ? 1 : 0);

export { menuReader };
