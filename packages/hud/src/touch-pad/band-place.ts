/* @layer shared-hud @kind logic */
import type { Rect } from '../layouts/geometry.type';
import { besideBlocks } from './beside-blocks';
import { grownAt } from './grown-at';
import { sideOf } from './side-of';
import { BLOCK_GAP } from './touch-pad.constants';
import type { BandPlace, HudTouchPad, Side } from './touch-pad.type';

const topOf = (box: Rect, side: Side, { free, view, zoom }: HudTouchPad): number => {
  const down = { at: box.y, length: box.h };
  const level = sideOf(down, view.h);
  if (level === 'end' && side !== 'middle') return Math.max(view.h - box.y - box.h, free.y);
  return grownAt(down, level, { at: free.y, length: free.h }, zoom);
};

const under = (place: Rect, side: Side, others: readonly BandPlace[]): Rect => others.reduce((at, other) => {
  const isInWay = other.side === side && at.y < other.rect.y + other.rect.h && other.rect.y < at.y + at.h;
  if (!isInWay) return at;
  const x = side === 'end' ? other.rect.x + other.rect.w - at.w : other.rect.x;
  return { ...at, x, y: other.rect.y + other.rect.h + BLOCK_GAP };
}, place);

const bandPlace = (box: Rect, pad: HudTouchPad, others: readonly BandPlace[]): BandPlace => {
  const { free, view, zoom, blocks } = pad;
  const across = { at: box.x, length: box.w };
  const side = sideOf(across, view.w);
  const grown = {
    x: grownAt(across, side, { at: free.x, length: free.w }, zoom), y: topOf(box, side, pad), w: box.w * zoom, h: box.h * zoom,
  };
  const place = side === 'middle' ? grown : under({ ...grown, x: besideBlocks(grown, side, blocks) }, side, others);
  return { side, rect: { ...place, x: besideBlocks(place, side, blocks) } };
};

export { bandPlace };
