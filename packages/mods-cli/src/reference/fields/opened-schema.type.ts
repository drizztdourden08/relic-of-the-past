/* @layer packages @kind types */
import type { z } from 'zod';

interface OpenedSchema {
  schema: z.ZodTypeAny;
  isNeeded: boolean;
  initial: string | null;
}

export type { OpenedSchema };
