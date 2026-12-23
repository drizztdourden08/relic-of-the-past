/* @layer shared-hud @kind logic */
import type { HudFieldDef } from '../schema.type';

const customField = (label: HudFieldDef['label'], required = false): HudFieldDef => ({
  type: 'custom', group: 'content', label, ...(required ? { required } : {}),
});

export { customField };
