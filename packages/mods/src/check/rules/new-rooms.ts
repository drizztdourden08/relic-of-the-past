/* @layer packages @kind logic */
import { jsonOf } from '../../manifest/json-of';
import { fileOfRoom } from '../../rooms/file-of-room';
import { modRoomSchema } from '../../rooms/mod-room-schema';
import type { CheckInput } from '../check-input.type';
import { textIn } from '../json/text-in';

const newRooms = ({ manifest: { rooms }, files }: CheckInput): string[] => rooms.filter((name) => {
  const json = jsonOf(textIn(files, fileOfRoom(name)) ?? '');
  const read = 'value' in json ? modRoomSchema.safeParse(json.value) : null;
  return read?.success !== true || read.data.like !== undefined;
});

export { newRooms };
