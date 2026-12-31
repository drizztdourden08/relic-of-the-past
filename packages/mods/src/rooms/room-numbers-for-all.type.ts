/* @layer packages @kind types */
import type { FoundMod } from '../read/read-mod.type';

type TakenRooms = Record<string, number>;

interface RoomNumbersInput {
  taken: TakenRooms;
  mods: readonly Pick<FoundMod, 'id' | 'rooms'>[];
  installed: readonly string[];
}

export type { RoomNumbersInput, TakenRooms };
