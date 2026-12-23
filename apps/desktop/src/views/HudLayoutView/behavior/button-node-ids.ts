/* @layer renderer-hud @kind logic */
import type { HudElementSpec, HudNode } from '@rotp/hud';

const draws = (node: HudNode, type: HudElementSpec['type']): boolean =>
  node.kind === 'container' ? node.children.some((child) => draws(child, type)) : node.element.type === type;

const idsOf = (node: HudNode): string[] =>
  node.kind === 'container' ? [node.id, ...node.children.flatMap(idsOf)] : [node.id];

const buttonNodeIds = (node: HudNode): string[] => {
  if (!draws(node, 'slot')) return [];
  if (node.kind === 'container' && draws(node, 'shape')) return node.children.flatMap(buttonNodeIds);
  return idsOf(node);
};

export { buttonNodeIds };
