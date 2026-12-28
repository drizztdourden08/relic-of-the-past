/* @layer renderer-hud @kind types */
import type { PlacedNode } from '@rotp/hud';
import type { DrawnKind, NodeContext } from './drawn-node.type';

interface DrawnNodes {
  drawn: readonly PlacedNode[];
  contextOf: (placed: PlacedNode) => NodeContext;
  kindOf: (placed: PlacedNode) => DrawnKind;
}

export type { DrawnNodes };
