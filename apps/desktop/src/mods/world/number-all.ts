/* @layer renderer-app @kind logic */
import { log } from '@app/log-bus';
import type { NumberedThings, ThingsOfMod } from './number-all.type';

const numberAll = <T>(mods: readonly ThingsOfMod<T>[], { most, what }: { most: number; what: string }): NumberedThings<T> => {
  const all = mods.flatMap(({ id, version, things }) => Object.entries(things).map(([name, entry]) => ({ id, name, entry, key: `${id}@${version}:${name}` })));
  const placed = all.slice(0, most).map((one, number) => ({ ...one, number }));
  if (placed.length < all.length) log.app(`The mods bring ${all.length} ${what}, and the game holds ${most}. The last ones are left out.`, 'warn');
  const numbers = mods.map(({ id }) => [id, Object.fromEntries(placed.filter((one) => one.id === id).map(({ name, number }) => [name, number]))] as const);
  return { placed, numbers: Object.fromEntries(numbers) };
};

export { numberAll };
