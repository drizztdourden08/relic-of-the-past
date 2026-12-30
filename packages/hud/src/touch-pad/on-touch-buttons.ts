/* @layer shared-hud @kind logic */
import { idsWithin } from '../engine/menu-pass/ids-within';
import type { PlacedNode } from '../engine/engine.type';
import type { Rect } from '../layouts/geometry.type';
import { buttonHolder } from './button-holder';
import { keptInside } from './kept-inside';
import { moveNodes } from './move-nodes';
import { ITEM_SHARE } from './touch-pad.constants';
import type { HudTouchSpot, Spot } from './touch-pad.type';

const middleOf = ({ x, y, w, h }: Rect): Spot => ({ x: x + w / 2, y: y + h / 2 });

const isGlyph = ({ node }: PlacedNode): boolean => node.kind === 'element' && node.element.type === 'glyph';

const onTouchButton = (nodes: readonly PlacedNode[], spot: HudTouchSpot): PlacedNode[] => {
  const found = buttonHolder(nodes, spot.slot);
  if (!found) return [];
  const { slot: { rect }, holder } = found;
  const from = middleOf(rect);
  const reach = Math.max(rect.w, rect.h) / 2 / ITEM_SHARE;
  const own = idsWithin(holder.node);
  const held = nodes.filter((placed) => own.has(placed.id) && !isGlyph(placed));
  return moveNodes(keptInside(held, from, reach), { from, to: spot, by: spot.size / (2 * reach) });
};

const onTouchButtons = (nodes: readonly PlacedNode[], spots: readonly HudTouchSpot[]): PlacedNode[] =>
  spots.flatMap((spot) => onTouchButton(nodes, spot));

export { onTouchButtons };
