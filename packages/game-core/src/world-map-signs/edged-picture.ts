/* @layer bridge-wasm @kind logic */
import { BESIDE, DARK_EDGE } from './world-map-signs.constants';
import type { SignPicture } from './world-map-signs.type';

const edgedPicture = (inner: Uint32Array, innerSize: number, size: number): SignPicture => {
  const margin = Math.floor((size - innerSize) / 2);
  const inside = (x: number, y: number): number =>
    (x < 0 || y < 0 || x >= innerSize || y >= innerSize ? 0 : inner[y * innerSize + x] ?? 0);
  const colours = Uint32Array.from({ length: size * size }, (_, at) => {
    const [x, y] = [(at % size) - margin, Math.floor(at / size) - margin];
    const isBeside = BESIDE.some((dy) => BESIDE.some((dx) => inside(x + dx, y + dy) !== 0));
    return inside(x, y) || (isBeside ? DARK_EDGE : 0);
  });
  return { size, colours: new Uint8ClampedArray(colours.buffer) };
};

export { edgedPicture };
