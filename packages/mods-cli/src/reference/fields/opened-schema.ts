/* @layer packages @kind logic */
import { z } from 'zod';
import type { OpenedSchema } from './opened-schema.type';

const openedSchema = (schema: z.ZodTypeAny): OpenedSchema => {
  if (schema instanceof z.ZodOptional) return { ...openedSchema(schema.unwrap()), isNeeded: false };
  if (schema instanceof z.ZodDefault) return { ...openedSchema(schema.removeDefault()), isNeeded: false, initial: JSON.stringify(schema._def.defaultValue()) };
  if (schema instanceof z.ZodEffects) return openedSchema(schema.innerType());
  return { schema, isNeeded: true, initial: null };
};

export { openedSchema };
