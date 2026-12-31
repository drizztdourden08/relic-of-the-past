/* @layer packages @kind logic */
import { jsonOf } from '../manifest/json-of';
import type { ModManifest } from '../manifest/mod-manifest.type';
import { ModReadError } from '../read/mod-read-error';
import { readModFile } from '../read/read-mod-file';
import type { ModFiles } from '../read/read-mod.type';
import { modRoomSchema } from './mod-room-schema';
import { fileOfRoom } from './file-of-room';
import type { ModRoom, ModRooms } from './mod-room.type';
import { ROOM_FILE_BYTES } from './mod-rooms.constants';
import { roomProblem } from './room-problem';

const roomIn = (file: string, text: string, people: readonly string[]): ModRoom => {
  const json = jsonOf(text);
  if ('detail' in json) throw new ModReadError({ kind: 'not-json', detail: `${file}: ${json.detail}` });
  const read = modRoomSchema.safeParse(json.value);
  if (!read.success) {
    const [issue] = read.error.issues;
    throw new ModReadError({ kind: 'bad-room', file, detail: [...(issue?.path ?? []), issue?.message ?? ''].join(' ') });
  }
  const problem = roomProblem(file, read.data, people);
  if (problem !== null) throw new ModReadError(problem);
  return read.data;
};

const readModRooms = async (files: ModFiles, id: string, { rooms: names, people }: Pick<ModManifest, 'rooms' | 'people'>): Promise<ModRooms> => {
  const read = async (name: string): Promise<[string, ModRoom]> => {
    const file = fileOfRoom(name);
    return [name, roomIn(file, await readModFile(files, id, file, ROOM_FILE_BYTES), people)];
  };
  return Object.fromEntries(await Promise.all(names.map(read)));
};

export { readModRooms };
