/* @layer shared-hud @kind logic */
import type { HudNode } from '../../types/hud-node';

const nestedNodes = (node: HudNode): HudNode[] => {
  if (node.kind === 'container') return node.children;
  const { element } = node;
  if (element.type === 'repeat') return [element.child];
  if (element.type !== 'switch') return [];
  return [...element.cases.map((entry) => entry.node), ...(element.otherwise ? [element.otherwise] : [])];
};

export { nestedNodes };
