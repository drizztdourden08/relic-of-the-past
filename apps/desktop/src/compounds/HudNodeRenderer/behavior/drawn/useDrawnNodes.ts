/* @layer renderer-hud @kind hook */
import { useMemo } from 'react';
import type { PlacedNode } from '@rotp/hud';
import { drawnKind } from './drawn-kind';
import { NO_CONTEXT } from './drawn-node.constants';
import type { NodeContext } from './drawn-node.type';
import type { DrawnNodes } from './drawn-nodes.type';
import { nodeContexts } from './node-contexts';
import { withContext } from './with-context';

const useDrawnNodes = (nodes: readonly PlacedNode[], inMenu: boolean): DrawnNodes => useMemo(() => {
  const contexts = nodeContexts(nodes, inMenu);
  const contextOf = ({ id }: PlacedNode): NodeContext => contexts.get(id) ?? NO_CONTEXT;
  return {
    drawn: inMenu ? nodes.map((placed) => withContext(placed, contextOf(placed))) : nodes,
    contextOf,
    kindOf: (placed) => drawnKind(placed, contextOf(placed), inMenu),
  };
}, [nodes, inMenu]);

export { useDrawnNodes };
