/* @layer shared-hud @kind logic */
import type { Rect } from '../layouts/geometry.type';
import { aboveBlocks } from './above-blocks';
import { besideBlocks } from './beside-blocks';
import { grownAt } from './grown-at';
import { sideOf } from './side-of';
import { BLOCK_GAP } from './touch-pad.constants';
import type { BandPlace, HudTouchPad, Side } from './touch-pad.type';
import { zoomWithin } from './zoom-within';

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

const insideFree = ({ x, w }: Rect, free: Rect): number => (
  Math.max(free.x + BLOCK_GAP, Math.min(x, free.x + free.w - w - BLOCK_GAP))
);

const bandPlace = (box: Rect, pad: HudTouchPad, others: readonly BandPlace[]): BandPlace => {
  const { free, view, blocks } = pad;
  const across = { at: box.x, length: box.w };
  const side = sideOf(across, view.w);
  const zoom = zoomWithin(box, side, pad);
  const grown = {
    x: grownAt(across, side, { at: free.x, length: free.w }, zoom), y: topOf(box, side, { ...pad, zoom }), w: box.w * zoom, h: box.h * zoom,
  };
  if (side === 'middle') return { side, rect: { ...grown, x: insideFree(grown, free), y: aboveBlocks(grown, blocks) } };
  const place = under({ ...grown, x: besideBlocks(grown, side, blocks) }, side, others);
  return { side, rect: { ...place, x: besideBlocks(place, side, blocks) } };
};

export { bandPlace };
