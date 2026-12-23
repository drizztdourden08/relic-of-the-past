/* @layer shared-hud @kind logic */
import type { HudNode } from '../../types/hud-node';

const known = new WeakMap<HudNode, ReadonlySet<string>>();

const nested = (node: HudNode): HudNode[] => {
  if (node.kind === 'container') return node.children;
  const { element } = node;
  if (element.type === 'repeat') return [element.child];
  if (element.type !== 'switch') return [];
  return [...element.cases.map((entry) => entry.node), ...(element.otherwise ? [element.otherwise] : [])];
};

const collect = (node: HudNode, ids: Set<string>): Set<string> => {
  ids.add(node.id);
  nested(node).forEach((child) => collect(child, ids));
  return ids;
};

const idsWithin = (node: HudNode): ReadonlySet<string> => {
  const ids = known.get(node) ?? collect(node, new Set());
  known.set(node, ids);
  return ids;
};

export { idsWithin };
