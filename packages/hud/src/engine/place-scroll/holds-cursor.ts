/* @layer shared-hud @kind logic */
import { entryAt } from '../menu-pass';
import type { HudNode } from '../../types/hud-node';
import type { MenuCursor } from '../engine.type';

const isEntry = (id: string, { root, list, entry }: MenuCursor): boolean => {
  const at = root && id.includes('#') ? entryAt(root, id) : null;
  return at !== null && at.entry === entry && at.list === list;
};

const isAt = (id: string, cursor: MenuCursor): boolean => (
  cursor.address === null ? isEntry(id, cursor) : id === cursor.address
);

const holdsCursor = (node: HudNode, cursor: MenuCursor): boolean => (
  isAt(node.id, cursor) || (node.kind === 'container' && node.children.some((child) => holdsCursor(child, cursor)))
);

export { holdsCursor };
