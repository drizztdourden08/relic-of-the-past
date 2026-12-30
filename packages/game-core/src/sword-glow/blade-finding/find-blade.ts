/* @layer bridge-wasm @kind logic */
import type { CoreLightFrame } from '../../shadow-casting/core-frame';
import { BODY_UP, EDGE_ENTRY, LINK_CAST, SHINE_ENTRY, SPRITE_LAYER, TIP_PIXELS } from '../sword-glow.constants';
import type { Blade, Point } from '../sword-glow.type';
import { toneOf } from './tone-of';

interface BladeColors {
  entries: Uint8Array;
  palette: Uint16Array;
}

const middleOf = (points: readonly Point[]): Point => {
  const [across, down] = points.reduce<[number, number]>((sum, [x, y]) => [sum[0] + x, sum[1] + y], [0, 0]);
  return [across / points.length + 0.5, down / points.length + 0.5];
};

const pixelsOf = ({ mask, casts }: CoreLightFrame, entries: Uint8Array, owner: number): Point[] => {
  const cast = casts[owner - 1], pixels: Point[] = [];
  if (!cast) return pixels;
  for (let y = Math.max(0, cast.top); y <= Math.min(mask.height - 1, cast.bottom); y += 1) {
    for (let x = Math.max(0, cast.left); x <= Math.min(mask.width - 1, cast.right); x += 1) {
      const at = (y * mask.width + x) * 2, entry = entries[at];
      if ((entry === EDGE_ENTRY || entry === SHINE_ENTRY) && mask.data[at] === SPRITE_LAYER && mask.data[at + 1] === owner) pixels.push([x, y]);
    }
  }
  return pixels;
};

const findBlade = (core: CoreLightFrame, { entries, palette }: BladeColors): Blade | null => {
  const owner = core.casts.findIndex(({ kind }) => kind === LINK_CAST) + 1, cast = core.casts[owner - 1];
  if (!cast || entries.length < core.mask.width * core.mask.height * 2) return null;
  const pixels = pixelsOf(core, entries, owner);
  if (pixels.length < TIP_PIXELS) return null;
  const body: Point = [(cast.ovalLeft + cast.ovalRight + 1) / 2, (cast.ground >= 0 ? cast.ground : cast.bottom) - BODY_UP];
  const away = ([x, y]: Point): number => Math.hypot(x - body[0], y - body[1]);
  const sorted = [...pixels].sort((one, other) => away(one) - away(other));
  return {
    pixels, body, owner, hilt: middleOf(sorted.slice(0, TIP_PIXELS)), tip: middleOf(sorted.slice(-TIP_PIXELS)),
    look: { edge: toneOf(palette[EDGE_ENTRY] ?? 0), shine: toneOf(palette[SHINE_ENTRY] ?? 0) },
  };
};

export { findBlade };
