/* @layer packages @kind logic */
import type { ModProblem } from '../manifest/mod-problem.type';
import type { KnownNames, ModRoom, PersonInRoom } from './mod-room.type';
import { LIKE_ROOMS, NO_NAMES, PEOPLE_BOUND_TO_THEIR_SCENE, ROOM_LIMITS, SELLER } from './mod-rooms.constants';
import { boxOf } from './objects/box-of';
import { shapeOf } from './objects/shape-of';

const hexOf = (value: number): string => `0x${value.toString(16)}`;

const objectProblem = (file: string, { object, at, size }: ModRoom['objects'][number]): ModProblem | null => {
  const shape = shapeOf(object);
  if (shape === null) return { kind: 'room-object', file, object: hexOf(object) };
  const [left, top, right, bottom] = boxOf(shape, size);
  const [x, y] = at;
  const isInside = x + left >= 0 && y + top >= 0 && x + right <= ROOM_LIMITS.lastTile + 1 && y + bottom <= ROOM_LIMITS.lastTile + 1;
  return isInside ? null : { kind: 'room-outside', file, object: hexOf(object), at: at.join(', ') };
};

const isRefused = (type: number, isNew: boolean): boolean => PEOPLE_BOUND_TO_THEIR_SCENE.has(type) || (isNew && type === SELLER);

const personProblem = (file: string, one: PersonInRoom, { isNew, known }: { isNew: boolean; known: readonly string[] }): ModProblem | null => {
  const { at } = one;
  if ('person' in one && !known.includes(one.person)) return { kind: 'bad-room', file, detail: `people ${one.person}` };
  if ('type' in one && isRefused(one.type, isNew)) return { kind: 'room-person', file, type: hexOf(one.type) };
  return at.every((tile) => tile % 2 === 0) ? null : { kind: 'bad-room', file, detail: `people ${at.join(', ')}` };
};

const chestProblem = (file: string, { item }: ModRoom['chests'][number], known: readonly string[]): ModProblem | null =>
  (typeof item === 'number' || known.includes(item) ? null : { kind: 'bad-room', file, detail: `chests ${item}` });

const startProblem = (file: string, { like, changes, door }: ModRoom): ModProblem | null => {
  if ((like === undefined) === (changes === undefined)) return { kind: 'bad-room', file, detail: 'like, changes' };
  if (like !== undefined && !LIKE_ROOMS.has(like)) return { kind: 'room-like', file, room: hexOf(like) };
  return changes !== undefined && door !== undefined ? { kind: 'bad-room', file, detail: 'changes, door' } : null;
};

const firstOf = <T>(list: readonly T[], look: (one: T) => ModProblem | null): ModProblem | null =>
  list.reduce<ModProblem | null>((found, one) => found ?? look(one), null);

const roomProblem = (file: string, room: ModRoom, { people, items }: KnownNames = NO_NAMES): ModProblem | null =>
  startProblem(file, room)
  ?? firstOf(room.objects, (one) => objectProblem(file, one))
  ?? firstOf(room.chests, (one) => chestProblem(file, one, items))
  ?? firstOf(room.people ?? [], (one) => personProblem(file, one, { isNew: room.like !== undefined, known: people }));

export { roomProblem };
