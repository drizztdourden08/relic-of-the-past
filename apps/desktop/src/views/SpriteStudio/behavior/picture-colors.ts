/* @layer renderer-components @kind logic */
import type { RgbaImage } from '@drizztdourden08/tessera/primitives';
import { HALF_ALPHA, HEX_RADIX } from './studio-art.constants';

const RGBA = 4;
const ALPHA = 3;

const hexOf = (rgb: ArrayLike<number>): string =>
  `#${[rgb[0], rgb[1], rgb[2]].map((value) => value.toString(HEX_RADIX).padStart(2, '0')).join('')}`;

const pictureColors = (image: RgbaImage, limit: number): string[] => {
  const found = new Set<string>();
  for (let at = 0; at < image.rgba.length && found.size < limit; at += RGBA) {
    if (image.rgba[at + ALPHA] >= HALF_ALPHA) found.add(hexOf(image.rgba.subarray(at, at + RGBA)));
  }
  return [...found];
};

export { pictureColors };
