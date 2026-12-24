/* @layer shared-hud @kind logic */
import type { HudNode } from '../../types/hud-node';
import { nodesIn } from './nodes-in';

const known = new WeakMap<HudNode, ReadonlySet<string>>();

const idsWithin = (node: HudNode): ReadonlySet<string> => {
  const ids = known.get(node) ?? new Set(nodesIn(node).map(({ id }) => id));
  known.set(node, ids);
  return ids;
};

export { idsWithin };
