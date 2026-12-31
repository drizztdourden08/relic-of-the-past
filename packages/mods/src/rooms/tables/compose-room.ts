/* @layer packages @kind logic */
import type { ModRoom } from '../mod-room.type';
import { shapeOf } from '../objects/shape-of';
import { itemNumber } from '../../items/item-number';
import type { ChestItems, ComposedRoom } from './composed-room.type';
import type { GameRoom, ObjectBytes } from './game-room.type';
import { objectBytes } from './object-bytes';
import { objectOfBytes } from './object-of-bytes';
import { CHEST, LAMP_CONES, POTS, WAYS_OUT } from './room-tables.constants';
import type { ChestInRoom } from './room-tables.type';

const isLampCones = (object: number): boolean => object === LAMP_CONES.object;

const isChest = (object: number): boolean => object === CHEST.small || object === CHEST.big;

const staysInNew = (object: number): boolean => shapeOf(object) !== null || POTS.has(object);

const waysOutOf = (doors: readonly number[]): readonly number[] => {
  const places = new Set(doors.filter((door) => WAYS_OUT.has(door >> 8)).map((door) => door & 0xff));
  return doors.filter((door) => places.has(door & 0xff));
};

const composeRoom = (game: GameRoom, room: ModRoom, { items, own }: ChestItems): ComposedRoom => {
  const isNew = room.like !== undefined;
  const left = new Set(room.without.map((at) => at.join()));
  const itemsLeft = [...items];
  const chests: ChestInRoom[] = [];

  const stays = (bytes: ObjectBytes): boolean => {
    const { object, at } = objectOfBytes(bytes);
    const item = isChest(object) ? itemsLeft.shift() : undefined;
    if (left.has(at.join()) || (isLampCones(object) && room.dark !== undefined)) return false;
    if (isNew) return !room.bare && staysInNew(object);
    if (item !== undefined) chests.push(item);
    return true;
  };

  const layers = game.layers.map((objects, index) => {
    const kept = objects.filter(stays);
    const added = room.objects.filter(({ layer }) => layer === index + 1).map(({ object, at, size }) => objectBytes(object, at, size));
    if (index > 0) return [...kept, ...added];
    chests.push(...room.chests.map(({ item, big }) => ({ item: itemNumber(item, own), big })));
    return [...kept, ...added, ...room.chests.map(({ at, big }) => objectBytes(big ? CHEST.big : CHEST.small, at, 0))];
  });
  if (room.dark === true) layers[LAMP_CONES.list]?.push(objectBytes(LAMP_CONES.object, [...LAMP_CONES.at], 0));
  return { room: { ...game, layers, doors: isNew ? waysOutOf(game.doors) : game.doors }, chests };
};

export { composeRoom };
