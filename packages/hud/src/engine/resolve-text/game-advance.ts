/* @layer shared-hud @kind logic */
import {
  GAME_ADVANCE, GAME_ADVANCES, KANA_ADVANCE, KANA_FONT_LATIN, KANA_OR_KANJI,
} from './game-advance.constants';

const latinAdvance = (char: string): number =>
  GAME_ADVANCES.find(([, chars]) => chars.includes(char))?.[0] ?? GAME_ADVANCE;

const gameAdvance = (text: string): number => {
  const japanese = KANA_OR_KANJI.test(text);
  return [...text].reduce((total, char) => {
    const wide = KANA_OR_KANJI.test(char) || (japanese && KANA_FONT_LATIN.test(char));
    return total + (wide ? KANA_ADVANCE : latinAdvance(char));
  }, 0);
};

export { gameAdvance };
