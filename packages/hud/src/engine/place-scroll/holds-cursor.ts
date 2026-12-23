/* @layer shared-hud @kind logic */
import type { HudNode } from '../../types/hud-node';
import type { MenuCursor } from '../engine.type';

const isAt = (id: string, cursor: MenuCursor): boolean => (
  cursor.address === null ? cursor.entry !== null && id.endsWith(`#${cursor.entry}`) : id === cursor.address
);

const holdsCursor = (node: HudNode, cursor: MenuCursor): boolean => (
  isAt(node.id, cursor) || (node.kind === 'container' && node.children.some((child) => holdsCursor(child, cursor)))
);

export { holdsCursor };
