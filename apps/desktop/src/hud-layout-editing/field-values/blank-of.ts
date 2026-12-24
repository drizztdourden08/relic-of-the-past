/* @layer renderer-components @kind logic */
import { HUD_TABLES } from '@rotp/hud';
import { STARTERS } from './starters.constants';
import { freshName } from './fresh-name';
import type { HudField, HudTableName } from '@rotp/hud';
import type { LayoutRefs } from '../layout-refs';
import type { FieldBag } from './field-values.type';

const starterOf = (field: HudField, refs: LayoutRefs, id: string): unknown => {
  if (field.name === 'id') return id;
  const starter = STARTERS[field.type];
  return starter ? starter(field, refs) : field.default ?? '';
};

const requiredValues = (fields: readonly HudField[], refs: LayoutRefs, id: string): FieldBag =>
  Object.fromEntries(fields
    .filter((field) => field.required)
    .map((field) => [
      field.name,
      (field.type === 'object' || field.type === 'lists') && field.of
        ? requiredValues(HUD_TABLES[field.of], refs, id)
        : starterOf(field, refs, id),
    ]));

const blankOf = (table: HudTableName, refs: LayoutRefs, taken: readonly string[] = []): FieldBag =>
  requiredValues(HUD_TABLES[table], refs, freshName(table, taken));

export { blankOf, requiredValues };
