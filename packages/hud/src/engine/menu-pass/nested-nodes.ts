/* @layer shared-hud @kind logic */
import type { HudNode } from '../../types/hud-node';
import { controlNodes } from '../control-nodes';

const nestedNodes = (node: HudNode): HudNode[] => {
  if (node.kind === 'container') return node.children;
  const { element } = node;
  if (element.type === 'repeat') return [element.child];
  if (element.type === 'controls') return controlNodes(element);
  if (element.type !== 'switch') return [];
  return [...element.cases.map((entry) => entry.node), ...(element.otherwise ? [element.otherwise] : [])];
};

export { nestedNodes };
