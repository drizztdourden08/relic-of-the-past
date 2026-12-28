/* @layer shared-hud @kind logic */
import type { HudNode } from '../../types/hud-node';
import type { Paint } from '../../types/hud-value';

const recolored = (node: Extract<HudNode, { kind: 'element' }>, color: Paint): HudNode => {
  const { element } = node;
  if (element.type === 'text' || element.type === 'link' || element.type === 'controller') return { ...node, element: { ...element, color } };
  if (element.type === 'bar') return { ...node, element: { ...element, fill: color } };
  if (element.type === 'shape' && element.colors && typeof color === 'string') {
    return { ...node, element: { ...element, colors: { ...element.colors, fill: color } } };
  }
  return { ...node, style: { ...node.style, tint: { color, mode: 'replace' } } };
};

const withColor = (node: HudNode, color: Paint | undefined): HudNode => (
  color === undefined || node.kind === 'container' ? node : recolored(node, color)
);

export { withColor };
