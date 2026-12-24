/* @layer renderer-components @kind logic */
import { isFrameId } from '../layout-roots';
import { walkNodes } from '../node-edits';
import { baseId } from './base-id';
import type { HudLayout, HudNode, PlacedNode } from '@rotp/hud';

const isSameContainer = (source: HudNode, drawn: HudNode): boolean =>
  source.kind === 'container' && drawn.kind === 'container';

const ownNodesOf = (doc: HudLayout, placed: readonly PlacedNode[]): PlacedNode[] => {
  const sources = new Map(walkNodes(doc)
    .filter(({ node }) => !isFrameId(node.id))
    .map(({ node }) => [node.id, node]));
  return placed.flatMap((entry) => {
    const source = sources.get(baseId(entry.id));
    if (!source) return [];
    return isSameContainer(source, entry.node) ? [entry] : [{ ...entry, node: source }];
  });
};

export { ownNodesOf };
