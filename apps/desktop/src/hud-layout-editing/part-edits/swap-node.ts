/* @layer renderer-components @kind logic */
import { mapNode } from '../node-edits';
import type { HudLayout, HudNode } from '@rotp/hud';

const swapNode = (doc: HudLayout, id: string, next: HudNode): HudLayout => {
  let found = false;
  const screen = mapNode(doc.screen, (node) => {
    if (found || node.id !== id) return node;
    found = true;
    return next;
  });
  return screen?.kind === 'container' ? { ...doc, screen } : doc;
};

export { swapNode };
