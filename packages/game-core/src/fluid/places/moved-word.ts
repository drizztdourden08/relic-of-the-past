/* @layer bridge-wasm @kind logic */
import { ACROSS_WORDS, DOWN_WORDS, FIGURE_WORDS } from './places.constants';

const movedWord = (word: number, at: number, right: number, down: number): number => {
  const field = at % FIGURE_WORDS;
  if (ACROSS_WORDS.includes(field)) return word + right;
  return DOWN_WORDS.includes(field) ? word + down : word;
};

export { movedWord };
