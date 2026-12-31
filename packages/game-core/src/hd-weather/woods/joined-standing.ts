/* @layer bridge-wasm @kind logic */
import { rectShared } from '../../shadow-casting/joined-land';
import type { Rect } from '../../shadow-casting/joined-land';
import { shelterOf } from './shelter-of';
import type { Standing } from './woods.type';

const joinedStanding = ({ left, top, right, bottom }: Rect, parts: readonly Standing[]): Standing => {
  const width = right - left, height = bottom - top, rise = new Uint8Array(width * height);
  for (const { rise: own, width: across, height: down, home: [x, y] } of parts) {
    const cut = rectShared({ left, top, right, bottom }, { left: x, top: y, right: x + across, bottom: y + down });
    if (!cut) continue;
    for (let row = cut.top; row < cut.bottom; row += 1) rise.set(own.subarray((row - y) * across + cut.left - x, (row - y) * across + cut.right - x), (row - top) * width + cut.left - left);
  }
  return { width, height, home: [left, top], rise, colors: null, shelter: shelterOf(rise, width, height) };
};

export { joinedStanding };
