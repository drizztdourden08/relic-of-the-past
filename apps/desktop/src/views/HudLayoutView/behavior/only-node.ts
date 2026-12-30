/* @layer renderer-hud @kind logic */
import type { HudNode } from '@rotp/hud';
import { nodeIdsOf } from './node-ids-of';

const onlyNode = <T extends HudNode>(node: T, id: string): T => {
  if (node.id === id || node.kind !== 'container') return node;
  return { ...node, children: node.children.filter((child) => nodeIdsOf(child).includes(id)).map((child) => onlyNode(child, id)) };
};

export { onlyNode };
