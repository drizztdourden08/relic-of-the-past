/* @layer bridge-wasm @kind logic */
import type { Puddle } from './puddles.type';

const everyPixel = ({ x, y, flatness }: Puddle, across: number, fits: (x: number, y: number) => boolean): boolean => {
  const down = across * flatness;
  for (let row = Math.floor(y - down); row <= y + down; row += 1) {
    const share = Math.min(1, Math.abs(row + 0.5 - y) / down), half = across * Math.sqrt(1 - share * share);
    for (let col = Math.floor(x - half); col <= x + half; col += 1) if (!fits(col, row)) return false;
  }
  return true;
};

export { everyPixel };
