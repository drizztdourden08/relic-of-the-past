/* @layer package @kind logic */
import type { FewColours } from './piece-code.type';
import { COLOUR_MASKS, MAX_COLOURS } from './piece-code.constants';

const markWith = (colours: Uint32Array, mask: number): FewColours | null => {
  const marks = new Uint8Array(colours.length);
  const seen = new Map<number, number>();
  for (const [at, colour] of colours.entries()) {
    const kept = colour & mask;
    let mark = seen.get(kept);
    if (mark === undefined) {
      if (seen.size === MAX_COLOURS) return null;
      mark = seen.size;
      seen.set(kept, mark);
    }
    marks[at] = mark;
  }
  return { palette: [...seen.keys()], marks };
};

const fewColours = (colours: Uint32Array): FewColours => {
  for (const mask of COLOUR_MASKS) {
    const marked = markWith(colours, mask);
    if (marked !== null) return marked;
  }
  return { palette: [0], marks: new Uint8Array(colours.length) };
};

export { fewColours };
