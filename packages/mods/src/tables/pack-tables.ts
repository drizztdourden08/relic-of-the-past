/* @layer packages @kind logic */
import { DROPS, HARM_CLASSES } from '../people/mod-people.constants';
import { FIRST_PRIZE, GOODS, HOOK, LEAVE, PACK_PLACES, PRIZES, SELLERS } from './mod-tables.constants';
import type { ModTables, PackedTables } from './mod-tables.type';
import type { TableRow } from './pack-tables.type';

const priceRows = ({ prices = {} }: ModTables): TableRow[] => {
  const goods = Object.entries(GOODS).map(([name, good]): TableRow => [HOOK.shop, good, prices[name as keyof typeof GOODS] ?? -1]);
  const sellers = Object.entries(SELLERS).map(([name, seller]): TableRow => [HOOK.price, seller, prices[name as keyof typeof SELLERS] ?? -1]);
  return [...goods, ...sellers].filter(([, , answer]) => answer >= 0);
};

const dropRows = ({ drops = {} }: ModTables): TableRow[] => Object.entries(drops).flatMap(([name, prizes]) => {
  const pack = DROPS.indexOf(name as (typeof DROPS)[number]) - 1;
  return Array.from({ length: PACK_PLACES }, (_, place): TableRow => [HOOK.drop, pack * PACK_PLACES + place, FIRST_PRIZE + PRIZES.indexOf(prizes[place % prizes.length] ?? 'heart')]);
});

const enemyRows = ({ enemies = {} }: ModTables): number[] => Object.entries(enemies).flatMap(([type, { health, harm, drops }]) =>
  [Number(type), health ?? LEAVE, harm === undefined ? LEAVE : HARM_CLASSES[harm], drops === undefined ? LEAVE : DROPS.indexOf(drops)]);

const packTables = (tables: readonly ModTables[]): PackedTables => ({
  answers: new Uint8Array(Int32Array.from(tables.flatMap((one) => [...priceRows(one), ...dropRows(one)]).flat()).buffer),
  enemies: Uint8Array.from(tables.flatMap(enemyRows)),
});

export { packTables };
