/* @layer shared-hud @kind logic */
import type { HudField } from './schema.type';

const fieldNames = (fields: readonly HudField[]): readonly string[] => fields.map(({ name }) => name);

export { fieldNames };
