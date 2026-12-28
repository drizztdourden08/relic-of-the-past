/* @layer renderer-components @kind logic */
import type { GroupNode } from '@rotp/game-data';

const groupDepth = (node: GroupNode): number =>
  node.children.reduce((deepest, child) => Math.max(deepest, 1 + groupDepth(child)), 0);

export { groupDepth };
