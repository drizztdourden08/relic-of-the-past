/* @layer renderer-hud @kind logic */
import type { PlacedNode } from '@rotp/hud';
import { contextBelow } from './context-below';
import { NO_CONTEXT } from './drawn-node.constants';
import type { NodeContext, NodeContexts, TrailStep } from './drawn-node.type';

const contextIn = (trail: TrailStep[], { node }: PlacedNode): NodeContext => {
  while (trail.length) {
    const last = trail.at(-1);
    if (last?.container.children.includes(node)) return last.context;
    trail.pop();
  }
  return NO_CONTEXT;
};

const nodeContexts = (nodes: readonly PlacedNode[], inMenu: boolean): NodeContexts => {
  const trail: TrailStep[] = [];
  return new Map(nodes.map((placed) => {
    const context = contextIn(trail, placed);
    if (placed.node.kind === 'container') {
      trail.push({ container: placed.node, context: contextBelow(placed, context, inMenu) });
    }
    return [placed.id, context];
  }));
};

export { nodeContexts };
