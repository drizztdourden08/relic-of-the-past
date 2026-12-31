/* @layer renderer-hud @kind logic */
import { MARK_FORMS, TO_PLAIN } from './kana-forms.constants';
import { toHiragana } from './to-hiragana';
import { toKatakana } from './to-katakana';

const markedLetter = (mark: string, letter: string): string | null => {
  const sign = toHiragana(letter);
  const plain = TO_PLAIN.get(sign) ?? sign;
  const marked = MARK_FORMS.get(mark)?.get(plain);
  if (marked === undefined) return null;
  const next = marked === sign ? plain : marked;
  return sign === letter ? next : toKatakana(next);
};

export { markedLetter };
