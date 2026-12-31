/* @layer packages @kind constants */
import { dropsSchema, enemiesSchema, pricesSchema } from '../../tables/table-schemas.constants';

const TABLE_SCHEMAS = { enemies: enemiesSchema, prices: pricesSchema, drops: dropsSchema } as const;

export { TABLE_SCHEMAS };
