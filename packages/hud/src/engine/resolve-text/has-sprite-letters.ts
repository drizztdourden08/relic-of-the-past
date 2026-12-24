/* @layer shared-hud @kind logic */
import { LETTER_WITH_MARK, SPRITE_LETTER } from './resolve-text.constants';

const hasSpriteLetters = (word: string): boolean =>
  [...word].every((char) => SPRITE_LETTER.test(char) || LETTER_WITH_MARK.test(char.normalize('NFD')));

export { hasSpriteLetters };
