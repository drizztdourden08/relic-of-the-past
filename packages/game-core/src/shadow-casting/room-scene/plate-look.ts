/* @layer bridge-wasm @kind logic */
import { FRAME_SHARE, PLATE_CORNER_PX } from './figures.constants';
import type { PartSize, PlateLook } from './figures.type';
import { mostSeen } from './most-seen';

const plateLook = (pixels: Uint8Array, { width, height }: PartSize): PlateLook => {
  const all = [...pixels.keys()], colorsOf = (isIn: (x: number, y: number) => boolean): number[] =>
    all.filter((at) => isIn(at % width, Math.floor(at / width))).map((at) => pixels[at] ?? 0);
  const sides = [colorsOf((x) => x === 0), colorsOf((x) => x === width - 1), colorsOf((_, y) => y === height - 1)], frame = mostSeen(sides.flat());
  const hasPlate = sides.every((side) => side.filter((color) => color === frame).length >= side.length * FRAME_SHARE);
  const deep = hasPlate ? PLATE_CORNER_PX : 1, corners = colorsOf((x, y) => y >= height - deep && (x < deep || x >= width - deep));
  return { hasPlate, around: new Set(hasPlate ? corners.filter((color) => color !== frame) : corners) };
};

export { plateLook };
