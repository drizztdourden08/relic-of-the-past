/* @layer renderer-hud @kind logic */
import type { HudNode } from '@rotp/hud';

const nodeIdsOf = (node: HudNode): string[] =>
  node.kind === 'container' ? [node.id, ...node.children.flatMap(nodeIdsOf)] : [node.id];

export { nodeIdsOf };
