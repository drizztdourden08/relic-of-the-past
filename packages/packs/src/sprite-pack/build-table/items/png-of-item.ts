/* @layer shared-storage @kind logic */
import { encodePng } from '../../png/encode-png';
import { pixelOfHex } from '../../sheet/pixel-of-hex';
import { RGBA_CHANNELS } from '../../sheet/sheet.constants';
import { ITEM_ART_SIZE } from './item-art.constants';
import type { ItemArt } from './item-art.type';

const pngOfItem = ({ pixels, colors }: Pick<ItemArt, 'pixels' | 'colors'>): Uint8Array => {
  const rgba = new Uint8Array(pixels.length * RGBA_CHANNELS);
  pixels.forEach((index, at) => {
    const color = colors[index - 1];
    if (color) rgba.set(pixelOfHex(color), at * RGBA_CHANNELS);
  });
  return encodePng({ width: ITEM_ART_SIZE, height: ITEM_ART_SIZE, rgba });
};

export { pngOfItem };
