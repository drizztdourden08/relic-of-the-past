/* @layer shared-asset-extraction @kind logic */
import type { ImageBuffer } from '../../../graphics/png-writer';

const isBlack = (picture: ImageBuffer, x: number, y: number): boolean => {
  const [red, green, blue, alpha] = picture.getPixel(x, y);
  return alpha !== 0 && red + green + blue === 0;
};

const clearOutside = (picture: ImageBuffer): ImageBuffer => {
  const { width, height } = picture;
  const open: [number, number][] = [];
  for (let at = 0; at < Math.max(width, height); at++) open.push([at, 0], [at, height - 1], [0, at], [width - 1, at]);
  for (let next = open.pop(); next; next = open.pop()) {
    const [x, y] = next;
    if (x < 0 || y < 0 || x >= width || y >= height || !isBlack(picture, x, y)) continue;
    picture.putPixel(x, y, [0, 0, 0, 0]);
    open.push([x + 1, y], [x - 1, y], [x, y + 1], [x, y - 1]);
  }
  return picture;
};

export { clearOutside };
