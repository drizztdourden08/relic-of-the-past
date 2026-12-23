/* @layer bridge-wasm @kind constants */
import { COUNTER_FIELDS } from './counter-fields.constants';
import { DUNGEON_FIELDS } from './dungeon-fields.constants';
import { EQUIPMENT_FIELDS } from './equipment-fields.constants';
import { HOOK_FIELDS } from './hook-fields.constants';
import { INVENTORY_FIELDS } from './inventory-fields.constants';
import { MANAGED_FIELDS } from './managed-fields.constants';
import { PROGRESS_FIELDS } from './progress-fields.constants';
import type { SaveField } from './save-field.type';
import { WORLD_FIELDS } from './world-fields.constants';

const ALL_SAVE_FIELDS: readonly SaveField[] = [
  ...WORLD_FIELDS, ...INVENTORY_FIELDS, ...EQUIPMENT_FIELDS, ...COUNTER_FIELDS, ...DUNGEON_FIELDS, ...PROGRESS_FIELDS, ...MANAGED_FIELDS,
  ...HOOK_FIELDS,
];

export { ALL_SAVE_FIELDS };
