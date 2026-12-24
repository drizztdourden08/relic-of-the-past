/* @layer shared-game @kind logic */
import type { SpellingInput } from './classify-match.type';

const isKnownSpelling = ({ run, at, phrase }: SpellingInput): boolean => {
  const found = run.slice(at, at + phrase.text.length);
  return found === phrase.text || phrase.severalWords || phrase.spellings.has(found.slice(phrase.nameAt));
};

export { isKnownSpelling };
