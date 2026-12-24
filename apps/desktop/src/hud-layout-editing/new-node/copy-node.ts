/* @layer renderer-components @kind logic */
import { mapNode } from '../node-edits';
import { freshId } from './fresh-id';
import type { HudNode } from '@rotp/hud';

const copyNode = (node: HudNode, usedIds: readonly string[]): HudNode => {
  const used = new Set(usedIds);
  const renamed = (current: HudNode): HudNode => {
    const id = freshId(current, used);
    used.add(id);
    return { ...current, id };
  };
  return mapNode(node, renamed) ?? node;
};

export { copyNode };
