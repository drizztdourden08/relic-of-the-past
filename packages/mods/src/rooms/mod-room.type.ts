/* @layer packages @kind types */
import type { z } from 'zod';
import type { modRoomSchema } from './mod-room-schema';

type ModRoom = z.infer<typeof modRoomSchema>;

type ModRooms = Readonly<Record<string, ModRoom>>;

interface KnownNames {
  people: readonly string[];
  items: readonly string[];
}

type PersonInRoom = NonNullable<ModRoom['people']>[number];

type RoomPlace = readonly [x: number, y: number];

export type { KnownNames, ModRoom, ModRooms, PersonInRoom, RoomPlace };
