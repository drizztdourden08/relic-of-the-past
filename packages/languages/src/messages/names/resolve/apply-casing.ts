/* @layer shared-game @kind logic */
import type { RefCasing } from '../../types';

const WORD_START = /(^|[\s-])(\p{L})/gu;

const titleCase = (text: string): string => (
  text.replace(WORD_START, (_match, lead: string, letter: string) => `${lead}${letter.toUpperCase()}`)
);

const applyCasing = (text: string, casing: RefCasing | undefined): string => {
  if (casing === 'upper') return text.toUpperCase();
  return casing === 'title' ? titleCase(text) : text;
};

export { applyCasing };
