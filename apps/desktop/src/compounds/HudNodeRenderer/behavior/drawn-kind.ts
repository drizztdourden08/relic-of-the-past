/* @layer renderer-hud @kind logic */
import type { PlacedNode } from '@rotp/hud';
import type { DrawnKind, NodeContext } from './drawn-node.type';
import { needsDrawing } from './needs-drawing';

const drawnKind = ({ node }: PlacedNode, { clip }: NodeContext, inMenu: boolean): DrawnKind => {
  if (node.kind === 'container' && !node.style && !(inMenu && node.focus)) return 'none';
  return needsDrawing(node, inMenu) || clip ? 'drawn' : 'classic';
};

export { drawnKind };
