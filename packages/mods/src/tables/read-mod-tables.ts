/* @layer packages @kind logic */
import { ModReadError } from '../read/mod-read-error';
import { readModFile } from '../read/read-mod-file';
import type { ModFiles } from '../read/read-mod.type';
import { valueIn } from '../read/value-in';
import { fileOfTable } from './file-of-table';
import { ORDINARY_ENEMIES, TABLE_FILE_BYTES } from './mod-tables.constants';
import type { ModTables, TableName } from './mod-tables.type';
import { dropsSchema, enemiesSchema, pricesSchema } from './table-schemas.constants';

const ordinaryOnly = (file: string, enemies: NonNullable<ModTables['enemies']>): NonNullable<ModTables['enemies']> => {
  const type = Object.keys(enemies).find((key) => !ORDINARY_ENEMIES.has(Number(key)));
  if (type !== undefined) throw new ModReadError({ kind: 'table-enemy', file, type });
  return enemies;
};

const fromTable = (name: TableName, text: string) => ({ kind: 'bad-table', file: fileOfTable(name), text }) as const;

const readModTables = async (files: ModFiles, id: string, names: readonly TableName[]): Promise<ModTables> => {
  const textOf = (name: TableName): Promise<string | null> =>
    (names.includes(name) ? readModFile(files, id, fileOfTable(name), TABLE_FILE_BYTES) : Promise.resolve(null));
  const [enemies, prices, drops] = await Promise.all([textOf('enemies'), textOf('prices'), textOf('drops')]);
  return {
    ...(enemies === null ? {} : { enemies: ordinaryOnly(fileOfTable('enemies'), valueIn(enemiesSchema, fromTable('enemies', enemies))) }),
    ...(prices === null ? {} : { prices: valueIn(pricesSchema, fromTable('prices', prices)) }),
    ...(drops === null ? {} : { drops: valueIn(dropsSchema, fromTable('drops', drops)) }),
  };
};

export { readModTables };
