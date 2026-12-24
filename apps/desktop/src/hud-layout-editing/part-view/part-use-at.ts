/* @layer renderer-components @kind logic */
import { focusRoot } from '../layout-roots';
import { nodeById } from '../node-edits';
import { isPartUse } from '../part-edits';
import type { HudLayout } from '@rotp/hud';
import type { PartUseNode, PartUsePlace } from '../part-edits';

const partUseAt = (layout: HudLayout, { rootKey, useId }: PartUsePlace): PartUseNode | null => {
  const node = nodeById(focusRoot(layout, rootKey), useId);
  return node && isPartUse(node) ? node : null;
};

export { partUseAt };
