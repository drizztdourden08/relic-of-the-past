/* @layer packages @kind logic */
import { DROPS, HARM_CLASSES } from '../people/mod-people.constants';
import { FIRST_PRIZE, HOOK, LEAVE, PACK_PLACES, PRIZES, SELLERS, SHELF_GOODS, SHOPKEEPER } from './mod-tables.constants';
import type { ModTables, PackedTables } from './mod-tables.type';

type Row = readonly [hook: number, about: number, answer: number];

const priceRows = ({ prices = {} }: ModTables): Row[] => {
  const shelf = Object.entries(SHELF_GOODS).map(([name, good]): Row => [HOOK.shop, (SHOPKEEPER << 8) | good, prices[name as keyof typeof SHELF_GOODS] ?? -1]);
  const sellers = Object.entries(SELLERS).map(([name, seller]): Row => [HOOK.price, seller, prices[name as keyof typeof SELLERS] ?? -1]);
  return [...shelf, ...sellers].filter(([, , answer]) => answer >= 0);
};

const dropRows = ({ drops = {} }: ModTables): Row[] => Object.entries(drops).flatMap(([name, prizes]) => {
  if (prizes === undefined) return [];
  const pack = DROPS.indexOf(name as (typeof DROPS)[number]) - 1;
  return Array.from({ length: PACK_PLACES }, (_, place): Row => [HOOK.drop, pack * PACK_PLACES + place, FIRST_PRIZE + PRIZES.indexOf(prizes[place % prizes.length] ?? 'heart')]);
});

const enemyRows = ({ enemies = {} }: ModTables): number[] => Object.entries(enemies).flatMap(([type, { health, harm, drops }]) =>
  [Number(type), health ?? LEAVE, harm === undefined ? LEAVE : HARM_CLASSES[harm], drops === undefined ? LEAVE : DROPS.indexOf(drops)]);

const packTables = (tables: readonly ModTables[]): PackedTables => ({
  answers: new Uint8Array(Int32Array.from(tables.flatMap((one) => [...priceRows(one), ...dropRows(one)]).flat()).buffer),
  enemies: Uint8Array.from(tables.flatMap(enemyRows)),
});

export { packTables };
