/* @layer shared-hud @kind logic */
import { KANA_OR_KANJI } from './game-advance.constants';
import { EVEN_LETTER_RATIO } from './resolve-text.constants';

const evenAdvance = (letter: string): number => (KANA_OR_KANJI.test(letter) ? 1 : EVEN_LETTER_RATIO);

export { evenAdvance };
