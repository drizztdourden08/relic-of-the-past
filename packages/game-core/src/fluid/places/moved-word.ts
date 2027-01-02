/* @layer bridge-wasm @kind logic */
import { ACROSS_WORDS, DOWN_WORDS, FIGURE_WORDS } from './places.constants';

const movedWord = (figures: Int16Array, at: number, right: number, down: number): number => {
  const field = at % FIGURE_WORDS, start = at - field, word = figures[at] ?? 0;
  if (field >= 4 && field <= 7 && (figures[start + 5] ?? -1) < (figures[start + 4] ?? 0)) return word;
  if (field === 8 && word === -1) return word;
  if ((field === 9 || field === 10) && (figures[start + 10] ?? -1) < (figures[start + 9] ?? 0)) return word;
  if (ACROSS_WORDS.includes(field)) return word + right;
  return DOWN_WORDS.includes(field) ? word + down : word;
};

export { movedWord };
