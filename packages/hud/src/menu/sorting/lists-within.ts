/* @layer shared-hud @kind logic */
import type { HudList } from '../../types/hud-interact';
import type { HudNode } from '../../types/hud-node';

const listsWithin = (node: HudNode): HudList[] => {
  if (node.kind === 'container') return node.children.flatMap(listsWithin);
  const { element } = node;
  if (element.type === 'repeat') return [...(element.list ? [element.list] : []), ...listsWithin(element.child)];
  if (element.type !== 'switch') return [];
  return [...element.cases.map((one) => one.node), ...(element.otherwise ? [element.otherwise] : [])].flatMap(listsWithin);
};

export { listsWithin };
