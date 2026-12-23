/* @layer shared-hud @kind logic */
import type { HudNode } from '../../types/hud-node';
import { nestedNodes } from './nested-nodes';

const known = new WeakMap<HudNode, ReadonlySet<string>>();

const collect = (node: HudNode, ids: Set<string>): Set<string> => {
  ids.add(node.id);
  nestedNodes(node).forEach((child) => collect(child, ids));
  return ids;
};

const idsWithin = (node: HudNode): ReadonlySet<string> => {
  const ids = known.get(node) ?? collect(node, new Set());
  known.set(node, ids);
  return ids;
};

export { idsWithin };
