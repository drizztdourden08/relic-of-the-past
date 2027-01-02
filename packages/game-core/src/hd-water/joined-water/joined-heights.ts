/* @layer bridge-wasm @kind logic */
import type { Rect } from '../../shadow-casting/joined-land';
import { rectShared } from '../../shadow-casting/joined-land';
import { TILE_PX } from '../../shadow-casting/area-tiles';
import { landHeights } from '../../shadow-casting/live-scene/land-heights';
import type { WaterArea } from './joined-water.type';

const joinedHeights = (areas: readonly WaterArea[], window: Rect): Uint8Array | null => {
  const width = window.right - window.left, known = areas.flatMap((area) => {
    const heights = landHeights.get(area.area);
    return heights ? [{ area, heights }] : [];
  });
  if (known.length < areas.length) return null;
  const out = new Uint8Array(width * (window.bottom - window.top));
  for (const { area: { home: [left, top], cols, rows }, heights } of known) {
    const cut = rectShared(window, { left, top, right: left + cols * TILE_PX, bottom: top + rows * TILE_PX });
    for (let y = cut?.top ?? 0; cut && y < cut.bottom; y += 1) {
      const from = (y - top) * cols * TILE_PX - left;
      out.set(heights.subarray(from + cut.left, from + cut.right), (y - window.top) * width + cut.left - window.left);
    }
  }
  return out;
};

export { joinedHeights };
