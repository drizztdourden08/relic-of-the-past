/* @layer packages @kind logic */
import type { RoomNumbersInput, TakenRooms } from './room-numbers-for-all.type';
import { roomNumbersFor } from './room-numbers-for';

const numbered = (taken: TakenRooms, mods: RoomNumbersInput['mods']): TakenRooms | null =>
  mods.reduce<TakenRooms | null>((rooms, mod) => (rooms === null ? null : roomNumbersFor(rooms, mod)), taken);

const ofMods = (taken: TakenRooms, installed: readonly string[]): TakenRooms =>
  Object.fromEntries(Object.entries(taken).filter(([key]) => installed.some((id) => key.startsWith(`${id}:`))));

const roomNumbersForAll = ({ taken, mods, installed }: RoomNumbersInput): TakenRooms | null =>
  numbered(taken, mods) ?? numbered(ofMods(taken, installed), mods);

export { roomNumbersForAll };
