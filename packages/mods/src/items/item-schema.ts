/* @layer packages @kind logic */
import { z } from 'zod';
import { MOD_KEY_RE } from '../manifest/mod-manifest.constants';

const itemSchema = z.strictObject({ says: z.string().regex(MOD_KEY_RE) });

export { itemSchema };
