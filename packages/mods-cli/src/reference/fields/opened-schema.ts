/* @layer packages @kind logic */
import { z } from 'zod';
import type { OpenedSchema } from './opened-schema.type';

const openedSchema = (schema: z.ZodTypeAny): OpenedSchema => {
  if (schema instanceof z.ZodOptional) return { ...openedSchema(schema.unwrap() as z.ZodTypeAny), isNeeded: false };
  if (schema instanceof z.ZodDefault) return { ...openedSchema(schema.removeDefault() as z.ZodTypeAny), isNeeded: false, initial: JSON.stringify(schema._def.defaultValue()) };
  if (schema instanceof z.ZodEffects) return openedSchema(schema.innerType() as z.ZodTypeAny);
  return { schema, isNeeded: true, initial: null };
};

export { openedSchema };
