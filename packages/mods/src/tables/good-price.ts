/* @layer packages @kind logic */
import { GOODS } from './mod-tables.constants';
import type { ModTables } from './mod-tables.type';

const TYPE_STEP = 0x100;

const goodPrice = (tables: readonly ModTables[], type: number, subtype: number): number | null => {
  const good = Object.entries(GOODS).find(([, code]) => code === type * TYPE_STEP + subtype)?.[0] as keyof typeof GOODS | undefined;
  return good === undefined ? null : tables.reduce<number | null>((price, { prices }) => prices?.[good] ?? price, null);
};

export { goodPrice };
