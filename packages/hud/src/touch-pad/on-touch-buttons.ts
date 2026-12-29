/* @layer shared-hud @kind logic */
import { idsWithin } from '../engine/menu-pass/ids-within';
import type { PlacedNode } from '../engine/engine.type';
import type { Rect } from '../layouts/geometry.type';
import { buttonHolder } from './button-holder';
import { keptInside } from './kept-inside';
import { moveNodes } from './move-nodes';
import { PICTURE_SHARE } from './touch-pad.constants';
import type { HudTouchSpot, Spot } from './touch-pad.type';

const middleOf = ({ x, y, w, h }: Rect): Spot => ({ x: x + w / 2, y: y + h / 2 });

const reachIn = ({ x, y, w, h }: Rect, at: Spot): number => Math.min(at.x - x, at.y - y, x + w - at.x, y + h - at.y);

const onTouchButton = (nodes: readonly PlacedNode[], spot: HudTouchSpot): PlacedNode[] => {
  const found = buttonHolder(nodes, spot.slot);
  if (!found) return [];
  const { slot, holder, button: drawn } = found;
  if (drawn) {
    const all = idsWithin(holder.node);
    const by = spot.size / (drawn.rect.w * PICTURE_SHARE);
    return moveNodes(nodes.filter(({ id }) => all.has(id)), { from: middleOf(drawn.rect), to: spot, by });
  }
  const from = middleOf(slot.rect);
  const reach = Math.max(reachIn(holder.rect, from), slot.rect.w / 2, slot.rect.h / 2);
  if (reach <= 0) return [];
  const own = idsWithin(holder.node);
  const button = keptInside(nodes.filter(({ id }) => own.has(id)), from, reach);
  return moveNodes(button, { from, to: spot, by: spot.size / (2 * reach) });
};

const onTouchButtons = (nodes: readonly PlacedNode[], spots: readonly HudTouchSpot[]): PlacedNode[] =>
  spots.flatMap((spot) => onTouchButton(nodes, spot));

export { onTouchButtons };
