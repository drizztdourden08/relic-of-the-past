/* @layer shared-hud @kind logic */
import { isLink } from '../is-link';
import { isPieceLink } from '../is-piece-link';
import { childBoxes } from '../place-flow';
import { childBoxesGrid } from '../place-grid';
import { childBoxesRing } from '../place-ring';
import { inView } from '../place-scroll';
import { resolveVisible } from '../resolve-box';
import type { HudContainer } from '../../types/hud-node';
import type { MeasureContext } from '../engine.type';
import type { ChildBox } from '../place-flow.type';
import type { Rect } from '../../layouts/geometry.type';

const flowedBoxes = (node: HudContainer, box: Rect, unit: number, ctx: MeasureContext): ChildBox[] => {
  if (node.layout === 'grid') return childBoxesGrid(node, box, unit, ctx);
  if (node.layout === 'ring') return childBoxesRing(node, box, unit, ctx);
  return childBoxes(node, box, unit, ctx);
};

const childBoxesOf = (node: HudContainer, box: Rect, unit: number, ctx: MeasureContext): ChildBox[] => {
  const boxes = inView(node, flowedBoxes(node, box, unit, ctx), { box, unit }, ctx);
  if (!node.children.some(isLink)) return boxes;
  const links = node.children.filter((child) => isLink(child) && resolveVisible(child, ctx)).map((link) => ({ node: link, box }));
  return [...links.filter(({ node: link }) => !isPieceLink(link)), ...boxes, ...links.filter(({ node: link }) => isPieceLink(link))];
};

export { childBoxesOf };
