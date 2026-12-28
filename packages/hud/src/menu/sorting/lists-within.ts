/* @layer shared-hud @kind logic */
import { controlNodes } from '../../engine/control-nodes';
import type { HudList } from '../../types/hud-interact';
import type { HudNode } from '../../types/hud-node';

const listsWithin = (node: HudNode): HudList[] => {
  if (node.kind === 'container') return node.children.flatMap(listsWithin);
  const { element } = node;
  if (element.type === 'repeat') return [...(element.list ? [element.list] : []), ...listsWithin(element.child)];
  if (element.type === 'controls') return controlNodes(element).flatMap(listsWithin);
  if (element.type !== 'switch') return [];
  return [...element.cases.map((one) => one.node), ...(element.otherwise ? [element.otherwise] : [])].flatMap(listsWithin);
};

export { listsWithin };
