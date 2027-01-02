/* @layer packages @kind types */
import type { z } from 'zod';
import type { dropsSchema, enemiesSchema, pricesSchema } from './table-schemas.constants';
import type { TABLE_NAMES } from './mod-tables.constants';

type TableName = (typeof TABLE_NAMES)[number];

interface ModTables {
  enemies?: z.infer<typeof enemiesSchema>;
  prices?: z.infer<typeof pricesSchema>;
  drops?: z.infer<typeof dropsSchema>;
}

interface PackedTables {
  answers: Uint8Array;
  enemies: Uint8Array;
}

export type { ModTables, PackedTables, TableName };
