/* @layer shared-hud @kind logic */
import type { HudListName } from '../../types/hud-interact';
import type { HudNode } from '../../types/hud-node';
import { idsWithin } from './ids-within';
import { nestedNodes } from './nested-nodes';

const known = new WeakMap<HudNode, ReadonlyMap<string, HudListName>>();

const collect = (node: HudNode, lists: Map<string, HudListName>): Map<string, HudListName> => {
  const list = node.kind === 'element' && node.element.type === 'repeat' ? node.element.list : undefined;
  if (list) nestedNodes(node).forEach((child) => idsWithin(child).forEach((id) => lists.set(id, list.from)));
  else nestedNodes(node).forEach((child) => collect(child, lists));
  return lists;
};

const listNodes = (root: HudNode): ReadonlyMap<string, HudListName> => {
  const lists = known.get(root) ?? collect(root, new Map());
  known.set(root, lists);
  return lists;
};

export { listNodes };
