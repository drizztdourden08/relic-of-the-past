/* @layer packages @kind logic */
import type { ModProblem } from '../manifest/mod-problem.type';
import type { ModRoom } from './mod-room.type';
import { LIKE_ROOMS, PEOPLE_BOUND_TO_THEIR_SCENE, ROOM_LIMITS, SELLER } from './mod-rooms.constants';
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

const personProblem = (file: string, isNew: boolean, { type, at }: NonNullable<ModRoom['people']>[number]): ModProblem | null => {
  if (PEOPLE_BOUND_TO_THEIR_SCENE.has(type) || (isNew && type === SELLER)) return { kind: 'room-person', file, type: hexOf(type) };
  return at.every((tile) => tile % 2 === 0) ? null : { kind: 'bad-room', file, detail: `people ${at.join(', ')}` };
};

const startProblem = (file: string, { like, changes, door }: ModRoom): ModProblem | null => {
  if ((like === undefined) === (changes === undefined)) return { kind: 'bad-room', file, detail: 'like, changes' };
  if (like !== undefined && !LIKE_ROOMS.has(like)) return { kind: 'room-like', file, room: hexOf(like) };
  return changes !== undefined && door !== undefined ? { kind: 'bad-room', file, detail: 'changes, door' } : null;
};

const firstOf = <T>(list: readonly T[], look: (one: T) => ModProblem | null): ModProblem | null =>
  list.reduce<ModProblem | null>((found, one) => found ?? look(one), null);

const roomProblem = (file: string, room: ModRoom): ModProblem | null =>
  startProblem(file, room)
  ?? firstOf(room.objects, (one) => objectProblem(file, one))
  ?? firstOf(room.people ?? [], (one) => personProblem(file, room.like !== undefined, one));

export { roomProblem };
