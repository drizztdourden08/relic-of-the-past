/* @layer renderer-components @kind logic */
import type { Message } from '@drizztdourden08/brock-core/i18n';
import { HUD_CONTAINER_FIELDS, HUD_ELEMENT_KINDS, HUD_NODE_FIELDS, HUD_TABLES } from '@rotp/hud';
import type { HudField } from '@rotp/hud';

const allFields = (): readonly HudField[] => [
  ...HUD_NODE_FIELDS,
  ...Object.values(HUD_CONTAINER_FIELDS).flat(),
  ...HUD_ELEMENT_KINDS.flatMap(({ fields }) => fields),
  ...Object.values(HUD_TABLES).flat(),
];

const fieldLabel = (field: string | undefined): Message | undefined =>
  allFields().find(({ name }) => name === field)?.label;

export { fieldLabel };
