/* @layer packages @kind logic */
import { modManifestSchema } from '@rotp/mods/reference';
import { z } from 'zod';
import type { FieldRow } from './field-row.type';
import { limitsOf } from './limits-of';
import { openedSchema } from './opened-schema';
import { typeOf } from './type-of';

const rowsIn = (given: z.ZodTypeAny, path: string, only: string | null): FieldRow[] => {
  const { schema } = openedSchema(given);
  if (schema instanceof z.ZodArray) return rowsIn(schema.element as z.ZodTypeAny, `${path}[]`, only);
  if (schema instanceof z.ZodDiscriminatedUnion) {
    const { discriminator, options } = schema as z.ZodDiscriminatedUnion<string, z.ZodObject<z.ZodRawShape>[]>;
    const kinds = options.map((option) => String((option.shape[discriminator] as z.ZodLiteral<string>).value));
    const own: FieldRow = { path: `${path}.${discriminator}`, type: `one of ${kinds.map((kind) => `\`"${kind}"\``).join(', ')}`, isNeeded: true, initial: null, limits: [], only };
    return [own, ...options.flatMap((option, at) => rowsIn(option.omit({ [discriminator]: true }), path, `${discriminator} \`"${kinds[at] ?? ''}"\``))];
  }
  if (!(schema instanceof z.ZodObject)) return [];
  return Object.entries(schema.shape as z.ZodRawShape).flatMap(([name, field]) => {
    const opened = openedSchema(field);
    const here = path === '' ? name : `${path}.${name}`;
    const row: FieldRow = { path: here, type: typeOf(opened.schema), isNeeded: opened.isNeeded, initial: opened.initial, limits: limitsOf(opened.schema), only };
    return [row, ...rowsIn(field, here, only)];
  });
};

const fieldRows = (): FieldRow[] => rowsIn(modManifestSchema, '', null);

export { fieldRows };
