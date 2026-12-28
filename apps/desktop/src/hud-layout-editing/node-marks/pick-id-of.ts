/* @layer renderer-components @kind logic */
import { isFrameId } from '../layout-roots';
import { embeddedOf } from '../node-edits';
import { baseId } from './base-id';
import type { HudLayout, HudNode } from '@rotp/hud';

const isRepeat = (node: HudNode): boolean => (
  node.kind === 'element' && (node.element.type === 'repeat' || node.element.type === 'controls')
);

const insideOf = (node: HudNode): readonly HudNode[] =>
  (node.kind === 'container' ? node.children : embeddedOf(node));

const holds = (node: HudNode, id: string): boolean =>
  node.id === id || insideOf(node).some((child) => holds(child, id));

const drawnOnceOf = (node: HudNode, id: string, box: string): string => {
  if (isRepeat(node)) return isFrameId(box) ? node.id : box;
  const next = insideOf(node).find((child) => holds(child, id));
  return next ? drawnOnceOf(next, id, node.kind === 'container' ? node.id : box) : id;
};

const pickIdOf = ({ screen }: HudLayout, placedId: string): string => {
  const id = baseId(placedId);
  return id === placedId ? id : drawnOnceOf(screen, id, screen.id);
};

export { pickIdOf };
