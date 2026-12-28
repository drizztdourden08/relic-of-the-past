/* @layer renderer-components @kind logic */
import type { RgbaImage } from '@drizztdourden08/tessera/primitives';
import { itemAt } from '@app/checked-access';
import { ALPHA, HALF_ALPHA, HEX_RADIX, RGBA } from './studio-art.constants';

const hexOf = (rgb: Uint8ClampedArray): string =>
  `#${Array.from(rgb, (value) => value.toString(HEX_RADIX).padStart(2, '0')).join('')}`;

const pictureColors = (image: RgbaImage, limit: number): string[] => {
  const found = new Set<string>();
  for (let at = 0; at < image.rgba.length && found.size < limit; at += RGBA) {
    if (itemAt(image.rgba, at + ALPHA) >= HALF_ALPHA) found.add(hexOf(image.rgba.subarray(at, at + ALPHA)));
  }
  return [...found];
};

export { pictureColors };
