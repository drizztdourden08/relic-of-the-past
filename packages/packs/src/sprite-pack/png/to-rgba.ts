/* @layer shared-storage @kind logic */
import { OPAQUE, PNG_COLOR } from './png.constants';
import type { PngChunk } from './png.type';

const RGB = 3;

const RGBA = 4;

const dataOf = (chunks: readonly PngChunk[], type: string): Uint8Array =>
  chunks.find((chunk) => chunk.type === type)?.data ?? new Uint8Array(0);

const spread = (pixels: Uint8Array, channels: number, alphaOf: (at: number) => number): Uint8Array => {
  const count = pixels.length / channels;
  const out = new Uint8Array(count * RGBA);
  for (let at = 0; at < count; at += 1) {
    out.set(pixels.subarray(at * channels, at * channels + RGB), at * RGBA);
    out[at * RGBA + RGB] = alphaOf(at);
  }
  return out;
};

const fromIndexed = (pixels: Uint8Array, chunks: readonly PngChunk[]): Uint8Array | null => {
  const colors = dataOf(chunks, 'PLTE');
  const alphas = dataOf(chunks, 'tRNS');
  if (pixels.some((index) => index * RGB + RGB > colors.length)) return null;
  const out = new Uint8Array(pixels.length * RGBA);
  pixels.forEach((index, at) => {
    out.set(colors.subarray(index * RGB, index * RGB + RGB), at * RGBA);
    out[at * RGBA + RGB] = alphas[index] ?? OPAQUE;
  });
  return out;
};

const toRgba = (pixels: Uint8Array, color: number, chunks: readonly PngChunk[]): Uint8Array | null => {
  if (color === PNG_COLOR.rgba) return pixels;
  if (color === PNG_COLOR.indexed) return fromIndexed(pixels, chunks);
  return spread(pixels, RGB, () => OPAQUE);
};

export { toRgba };
