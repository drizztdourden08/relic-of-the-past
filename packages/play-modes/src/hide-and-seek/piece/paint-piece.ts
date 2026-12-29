/* @layer package @kind logic */
import { COLOUR_BYTES, OPAQUE, PIXEL_BYTES } from './piece-code.constants';

const paintPiece = (plain: Uint8Array, colours: number): Uint8ClampedArray<ArrayBuffer> | null => {
  const marks = plain.subarray(colours * COLOUR_BYTES);
  const pixels = new Uint8ClampedArray(marks.length * PIXEL_BYTES);
  for (const [at, mark] of marks.entries()) {
    if (mark >= colours) return null;
    pixels.set(plain.subarray(mark * COLOUR_BYTES, (mark + 1) * COLOUR_BYTES), at * PIXEL_BYTES);
    pixels[at * PIXEL_BYTES + COLOUR_BYTES] = OPAQUE;
  }
  return pixels;
};

export { paintPiece };
