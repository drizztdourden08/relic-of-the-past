/* @layer shared-game @kind logic */
import type { GlyphReader } from './glyph-reader.type';

const strangeLetters = (text: string, reader: GlyphReader): string[] => {
  const strange = new Set<string>();
  let at = 0;
  while (at < text.length) {
    const length = reader(text, at);
    if (length === 0) strange.add(text.charAt(at));
    at += Math.max(length, 1);
  }
  return [...strange];
};

export { strangeLetters };
