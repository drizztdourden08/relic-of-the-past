/* @layer shared-game @kind logic */
import { LETTER } from './word-edges.constants';

const isWordGlyph = (glyph: string | undefined): boolean => glyph !== undefined && LETTER.test(glyph);

export { isWordGlyph };
