/* @layer renderer-hud @kind logic */
import type { PlacedNode } from '@rotp/hud';
import { nodeIdsOf } from '../../HudLayoutView/behavior/node-ids-of';

const stayingNodes = (placed: readonly PlacedNode[]): readonly PlacedNode[] => {
  const leaving = new Set(placed.filter(({ node }) => node.transition?.exit).flatMap(({ node }) => nodeIdsOf(node)));
  return leaving.size === 0 ? placed : placed.filter(({ id }) => !leaving.has(id));
};

export { stayingNodes };
