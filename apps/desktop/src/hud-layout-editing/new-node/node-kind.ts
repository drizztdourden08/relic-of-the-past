/* @layer renderer-components @kind logic */
import { isOverlay } from '@rotp/hud';
import type { HudContainer, HudGridContainer, HudNode } from '@rotp/hud';

const isStacked = (node: HudGridContainer): boolean =>
  (node.columns.length === 1 && node.rows?.length === 1) || (node.children.length > 1 && isOverlay(node));

const containerKind = (node: HudContainer): string => {
  if (node.layout === 'grid') return isStacked(node) ? 'overlay' : 'grid';
  const layout: string = node.layout ?? 'flex';
  return layout === 'flex' ? node.direction : layout;
};

const nodeKind = (node: HudNode): string =>
  (node.kind === 'container' ? containerKind(node) : node.element.type);

export { nodeKind };
