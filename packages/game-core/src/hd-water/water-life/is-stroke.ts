/* @layer bridge-wasm @kind logic */
import { STROKE_VIOLET, STROKE_WHITE } from './water-life.constants';

const isStrokeColor = (entry: number | undefined): boolean => entry === STROKE_WHITE || entry === STROKE_VIOLET;

const isStroke = (entries: Uint8Array, at: number, width: number): boolean => {
  if (entries[at] !== STROKE_WHITE) return entries[at] === STROKE_VIOLET;
  return [at - 2, at + 2, at - width * 2, at + width * 2].filter((beside) => isStrokeColor(entries[beside])).length > 1;
};

export { isStroke };
