/* @layer bridge-wasm @kind logic */
import { rectShared } from '../../shadow-casting/joined-land';
import { RIM_PX } from './woods.constants';
import type { GroundShape } from './woods.type';

const layEdges = (out: Uint8Array, width: number, height: number): void => {
  const inside = width - RIM_PX;
  for (let row = RIM_PX; row < height - RIM_PX; row += 1) {
    out.fill(out[row * width + RIM_PX] ?? 0, row * width, row * width + RIM_PX);
    out.fill(out[row * width + inside - 1] ?? 0, row * width + inside, (row + 1) * width);
  }
  for (let row = 0; row < RIM_PX; row += 1) {
    out.copyWithin(row * width, RIM_PX * width, (RIM_PX + 1) * width);
    out.copyWithin((height - 1 - row) * width, (height - RIM_PX - 1) * width, (height - RIM_PX) * width);
  }
};

const rimmedGround = (own: GroundShape, beside: readonly GroundShape[]): { ground: Uint8Array; width: number; height: number } => {
  const width = own.width + 2 * RIM_PX, height = own.height + 2 * RIM_PX, ground = new Uint8Array(width * height), [left, top] = [own.home[0] - RIM_PX, own.home[1] - RIM_PX];
  const lay = ({ ground: from, width: across, height: down, home: [x, y] }: GroundShape): void => {
    const cut = rectShared({ left, top, right: left + width, bottom: top + height }, { left: x, top: y, right: x + across, bottom: y + down });
    if (!cut) return;
    for (let row = cut.top; row < cut.bottom; row += 1) ground.set(from.subarray((row - y) * across + cut.left - x, (row - y) * across + cut.right - x), (row - top) * width + cut.left - left);
  };
  lay(own);
  layEdges(ground, width, height);
  for (const next of beside) lay(next);
  return { ground, width, height };
};

export { rimmedGround };
