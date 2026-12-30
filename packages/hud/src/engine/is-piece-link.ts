/* @layer shared-hud @kind logic */
import type { HudNode } from '../types/hud-node';

const isPieceLink = (node: HudNode): boolean => (
  node.kind === 'element' && node.element.type === 'link' && node.element.hero !== undefined
);

export { isPieceLink };
