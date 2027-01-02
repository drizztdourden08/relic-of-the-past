/* @layer packages @kind logic */
import type { FoundMod } from '../read/read-mod.type';
import { ROOM_NUMBERS } from './mod-rooms.constants';
import { roomKeyOf } from './room-key-of';

const allNumbers = Array.from({ length: ROOM_NUMBERS.count }, (_, index) => ROOM_NUMBERS.first + index);

const roomNumbersFor = (before: Readonly<Record<string, number>>, { id, rooms }: Pick<FoundMod, 'id' | 'rooms'>): Record<string, number> | null => {
  const taken = Object.fromEntries(Object.entries(before).filter(([, number]) => allNumbers.includes(number)));
  const used = new Set(Object.values(taken));
  const free = allNumbers.filter((number) => !used.has(number));
  const wanted = Object.entries(rooms).filter(([, room]) => room.like !== undefined).map(([name]) => roomKeyOf(id, name));
  const missing = wanted.filter((key) => taken[key] === undefined);
  if (missing.length > free.length) return null;
  const given = missing.flatMap((key, index): [string, number][] => (free[index] === undefined ? [] : [[key, free[index]]]));
  return { ...taken, ...Object.fromEntries(given) };
};

export { roomNumbersFor };
