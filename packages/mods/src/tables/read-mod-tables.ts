/* @layer packages @kind logic */
import { ModReadError } from '../read/mod-read-error';
import { readModFile } from '../read/read-mod-file';
import type { ModFiles } from '../read/read-mod.type';
import { fileOfTable } from './file-of-table';
import { ORDINARY_ENEMIES, TABLE_FILE_BYTES } from './mod-tables.constants';
import type { ModTables, TableName } from './mod-tables.type';
import { tableIn } from './table-in';
import { dropsSchema, enemiesSchema, pricesSchema } from './table-schemas.constants';

const ordinaryOnly = (file: string, enemies: NonNullable<ModTables['enemies']>): NonNullable<ModTables['enemies']> => {
  const type = Object.keys(enemies).find((key) => !ORDINARY_ENEMIES.has(Number(key)));
  if (type !== undefined) throw new ModReadError({ kind: 'table-enemy', file, type });
  return enemies;
};

const readModTables = async (files: ModFiles, id: string, names: readonly TableName[]): Promise<ModTables> => {
  const textOf = (name: TableName): Promise<string | null> =>
    (names.includes(name) ? readModFile(files, id, fileOfTable(name), TABLE_FILE_BYTES) : Promise.resolve(null));
  const [enemies, prices, drops] = await Promise.all([textOf('enemies'), textOf('prices'), textOf('drops')]);
  return {
    ...(enemies === null ? {} : { enemies: ordinaryOnly(fileOfTable('enemies'), tableIn(enemiesSchema, fileOfTable('enemies'), enemies)) }),
    ...(prices === null ? {} : { prices: tableIn(pricesSchema, fileOfTable('prices'), prices) }),
    ...(drops === null ? {} : { drops: tableIn(dropsSchema, fileOfTable('drops'), drops) }),
  };
};

export { readModTables };
