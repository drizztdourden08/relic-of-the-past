/* @layer packages @kind logic */
import { z } from 'zod';
import { MOD_KEY_RE } from '../manifest/mod-manifest.constants';
import { DROPS, ENEMY_MOVES, HARMS, MOST_FRAMES, MOST_HEALTH, MOST_SPEED } from './mod-people.constants';

const enemySchema = z.strictObject({
  moves: z.enum(ENEMY_MOVES).default('wanders'),
  speed: z.number().int().min(0).max(MOST_SPEED).default(8),
  health: z.number().int().min(1).max(MOST_HEALTH).default(4),
  harm: z.enum(HARMS).default('some'),
  drops: z.enum(DROPS).default('nothing'),
});

const personSchema = z.strictObject({
  height: z.union([z.literal(16), z.literal(24), z.literal(32)]).default(24),
  turns: z.boolean().default(true),
  frames: z.number().int().min(1).max(MOST_FRAMES).default(1),
  pace: z.number().int().min(1).max(240).default(16),
  says: z.string().regex(MOD_KEY_RE).optional(),
  enemy: enemySchema.optional(),
}).refine(({ says, enemy }) => (says === undefined) !== (enemy === undefined), { message: 'says, enemy' });

export { personSchema };
