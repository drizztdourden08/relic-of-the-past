/* @layer shared-game @kind logic */
import { isWordGlyph } from './is-word-glyph';

const endsWord = (run: string, end: number): boolean => !isWordGlyph(run[end]);

export { endsWord };
