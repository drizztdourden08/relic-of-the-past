/* @layer bridge-wasm @kind constants */
import type { ChoiceIndents } from '@rotp/game-data';

const CURSOR_CHAR = String.fromCodePoint(0xe0e4);

const JAPANESE_CHOICE_INDENTS: ChoiceIndents = { yes: `  ${CURSOR_CHAR} `, no: '    ' };

const JAPANESE_GLYPH_WIDTH_PX = 11;

export { JAPANESE_CHOICE_INDENTS, JAPANESE_GLYPH_WIDTH_PX };
