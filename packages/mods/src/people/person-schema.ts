/* @layer packages @kind logic */
import { z } from 'zod';
import { MOD_KEY_RE } from '../manifest/mod-manifest.constants';
import { MOST_FRAMES } from './mod-people.constants';

const personSchema = z.strictObject({
  height: z.union([z.literal(16), z.literal(24), z.literal(32)]).default(24),
  turns: z.boolean().default(true),
  frames: z.number().int().min(1).max(MOST_FRAMES).default(1),
  pace: z.number().int().min(1).max(240).default(16),
  says: z.string().regex(MOD_KEY_RE),
});

export { personSchema };
