/* @layer shared-hud @kind logic */
import type { HudNode } from '../types/hud-node';

const nodesIn = (node: HudNode): HudNode[] => {
  if (node.kind === 'container') return [node, ...node.children.flatMap(nodesIn)];
  const { element } = node;
  if (element.type === 'repeat') return [node, ...nodesIn(element.child)];
  if (element.type !== 'switch') return [node];
  const { cases, otherwise } = element;
  return [node, ...cases.flatMap((one) => nodesIn(one.node)), ...(otherwise ? nodesIn(otherwise) : [])];
};

export { nodesIn };
