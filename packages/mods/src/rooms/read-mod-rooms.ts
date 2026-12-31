/* @layer packages @kind logic */
import type { FileStore } from '@drizztdourden08/brock-core';
import { jsonOf } from '../manifest/json-of';
import { ModReadError } from '../read/mod-read-error';
import { readModFile } from '../read/read-mod-file';
import { modRoomSchema } from './mod-room-schema';
import type { ModRoom, ModRooms } from './mod-room.type';
import { ROOM_FILE_BYTES } from './mod-rooms.constants';
import { roomProblem } from './room-problem';

const roomIn = (file: string, text: string): ModRoom => {
  const json = jsonOf(text);
  if ('detail' in json) throw new ModReadError({ kind: 'not-json', detail: `${file}: ${json.detail}` });
  const read = modRoomSchema.safeParse(json.value);
  if (!read.success) {
    const [issue] = read.error.issues;
    throw new ModReadError({ kind: 'bad-room', file, detail: [...(issue?.path ?? []), issue?.message ?? ''].join(' ') });
  }
  const problem = roomProblem(file, read.data);
  if (problem !== null) throw new ModReadError(problem);
  return read.data;
};

const readModRooms = async (files: FileStore, id: string, names: readonly string[]): Promise<ModRooms> => {
  const read = async (name: string): Promise<[string, ModRoom]> => {
    const file = `rooms/${name}.json`;
    return [name, roomIn(file, await readModFile(files, id, file, ROOM_FILE_BYTES))];
  };
  return Object.fromEntries(await Promise.all(names.map(read)));
};

export { readModRooms };
