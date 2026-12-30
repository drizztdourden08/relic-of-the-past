/* @layer bridge-wasm @kind logic */
import { TILE_PX } from '../area-tiles';
import type { AreaPixels } from '../area-tiles';
import type { FoundObject } from '../object-finding';
import { CHANNEL_BITS, CHANNEL_MOST, LEAF_TINT, PLAIN_TINT, VIVID_TINT } from './height-scene.constants';
import type { ObjectTint } from './height-scene.type';

const channelOf = (color: number, channel: number): number => ((color >> (channel * CHANNEL_BITS)) & CHANNEL_MOST) / CHANNEL_MOST;

const averageColor = ({ object, x, y }: FoundObject, { entries, isInk, palette, width }: AreaPixels): ObjectTint => {
  let red = 0, green = 0, blue = 0, count = 1;
  for (let row = y; row < y + object.rows * TILE_PX; row += 2) {
    for (let col = x; col < x + object.cols * TILE_PX; col += 2) {
      const entry = entries[row * width + col] ?? 0;
      if (isInk[entry] === 1) continue;
      const color = palette[entry] ?? 0;
      red += channelOf(color, 0);
      green += channelOf(color, 1);
      blue += channelOf(color, 2);
      count += 1;
    }
  }
  return [red / count, green / count, blue / count];
};

const objectTint = (found: FoundObject, area: AreaPixels): ObjectTint => {
  const [red, green, blue] = averageColor(found, area);
  const most = Math.max(red, green, blue), vivid = most > 0 ? (most - Math.min(red, green, blue)) / most : 0;
  const isLeafy = found.object.parts.some(({ material }) => material === 'leaves');
  const share = (isLeafy ? LEAF_TINT : PLAIN_TINT) + VIVID_TINT * vivid;
  return [red * share, green * share, blue * share];
};

export { objectTint };
