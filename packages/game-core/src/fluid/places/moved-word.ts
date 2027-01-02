/* @layer bridge-wasm @kind logic */
import { ACROSS_WORDS, DOWN_WORDS, FIGURE_WORDS, FLOOR_WORD, SPAN_OF_WORD } from './places.constants';

const isAbsent = (figures: Int16Array, start: number, field: number): boolean => {
  const span = SPAN_OF_WORD[field];
  if (!span) return field === FLOOR_WORD && figures[start + field] === -1;
  return (figures[start + span[1]] ?? -1) < (figures[start + span[0]] ?? 0);
};

const movedWord = (figures: Int16Array, at: number, right: number, down: number): number => {
  const field = at % FIGURE_WORDS, word = figures[at] ?? 0;
  if (isAbsent(figures, at - field, field)) return word;
  if (ACROSS_WORDS.includes(field)) return word + right;
  return DOWN_WORDS.includes(field) ? word + down : word;
};

export { movedWord };
