/* @layer renderer-hud @kind logic */
import type { HudElementSpec, HudNode } from '@rotp/hud';
import { nodeIdsOf } from './node-ids-of';

const draws = (node: HudNode, type: HudElementSpec['type']): boolean =>
  node.kind === 'container' ? node.children.some((child) => draws(child, type)) : node.element.type === type;

const buttonNodeIds = (node: HudNode): string[] => {
  if (!draws(node, 'slot')) return [];
  if (node.kind === 'container' && draws(node, 'shape')) return node.children.flatMap(buttonNodeIds);
  return nodeIdsOf(node);
};

export { buttonNodeIds };
