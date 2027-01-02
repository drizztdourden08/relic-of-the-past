/* @layer packages @kind logic */
import type { RgbaPicture } from '@rotp/packs';
import { CHANNEL_BYTES } from './drawing.constants';

const enlarged = ({ width, height, rgba }: RgbaPicture, scale: number): RgbaPicture => {
  const [wide, high] = [width * scale, height * scale];
  const out = new Uint8Array(wide * high * CHANNEL_BYTES);
  for (let pixel = 0; pixel < wide * high; pixel += 1) {
    const [x, y] = [Math.floor((pixel % wide) / scale), Math.floor(Math.floor(pixel / wide) / scale)];
    const from = (y * width + x) * CHANNEL_BYTES;
    out.set(rgba.subarray(from, from + CHANNEL_BYTES), pixel * CHANNEL_BYTES);
  }
  return { width: wide, height: high, rgba: out };
};

export { enlarged };
