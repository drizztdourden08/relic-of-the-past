/* @layer shared-game @kind constants */
import type { GrammarRules } from '../names/grammar/grammar.type';

const FIRST_LETTER = 65;

const FRENCH_Y_TILE = 0x167;

const DRAWN_LETTERS: Partial<Record<GrammarRules['language'], readonly string[]>> = { fr: ['X', 'Z', '-'] };

const MOVED_LETTERS: Partial<Record<GrammarRules['language'], Readonly<Record<string, number>>>> = { fr: { Y: FRENCH_Y_TILE } };

export { DRAWN_LETTERS, FIRST_LETTER, MOVED_LETTERS };
