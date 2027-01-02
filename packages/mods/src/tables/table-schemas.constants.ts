/* @layer packages @kind constants */
import { z } from 'zod';
import { DROPS, HARMS } from '../people/mod-people.constants';
import { MOST_ENEMY_HEALTH, MOST_RUPEES, PACK_PLACES, PRIZES } from './mod-tables.constants';

const price = z.number().int().min(0).max(MOST_RUPEES).optional();
const pack = z.array(z.enum(PRIZES)).min(1).max(PACK_PLACES).optional();

const enemiesSchema = z.record(z.string().regex(/^0x[0-9a-f]{1,2}$/i), z.strictObject({
  health: z.number().int().min(1).max(MOST_ENEMY_HEALTH).optional(),
  harm: z.enum(HARMS).optional(),
  drops: z.enum(DROPS).optional(),
}));

const pricesSchema = z.strictObject({
  'red-potion': price, 'blue-shield': price, 'red-shield': price, heart: price, arrows: price, bombs: price, bee: price, 'king-zora': price,
  'bottle-merchant': price, 'witch-green-potion': price, 'witch-blue-potion': price, 'witch-red-potion': price, 'bomb-shop-bombs': price,
  'super-bomb': price,
});

const dropsSchema = z.strictObject({ hearts: pack, rupees: pack, magic: pack, bombs: pack, arrows: pack, mixed: pack, rich: pack });

export { dropsSchema, enemiesSchema, pricesSchema };
