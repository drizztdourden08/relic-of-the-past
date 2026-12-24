/* @layer renderer-components @kind logic */
import { PLACEMENT_FIELDS } from './part-edits.constants';
import type { HudNode } from '@rotp/hud';

const splitPlacement = (node: HudNode): { placement: Partial<HudNode>; look: Partial<HudNode> } => {
  const entries = Object.entries(node);
  return {
    placement: Object.fromEntries(entries.filter(([field]) => PLACEMENT_FIELDS.has(field))),
    look: Object.fromEntries(entries.filter(([field]) => !PLACEMENT_FIELDS.has(field))),
  };
};

export { splitPlacement };
