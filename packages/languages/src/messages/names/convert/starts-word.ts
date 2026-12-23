/* @layer shared-game @kind logic */
import { isWordGlyph } from './is-word-glyph';

const startsWord = (run: string, at: number): boolean => !isWordGlyph(run[at - 1]);

export { startsWord };
