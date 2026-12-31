/* @layer packages @kind logic */
import { jsonOf } from '../../manifest/json-of';
import type { ModProblem } from '../../manifest/mod-problem.type';
import { fileOfRoom } from '../../rooms/file-of-room';
import { modRoomSchema } from '../../rooms/mod-room-schema';
import type { KnownNames, ModRoom } from '../../rooms/mod-room.type';
import { roomProblem } from '../../rooms/room-problem';
import type { CheckInput } from '../check-input.type';
import { jsonPlaces } from '../json/json-places';
import { lineOfPath } from '../json/line-of-path';
import { textIn } from '../json/text-in';
import { shownValue } from '../manifest/shown-value';
import type { ModFinding } from '../mod-finding.type';
import { offFloor } from './off-floor';
import { GOOD_ROOM } from './room-findings.constants';

const problemsIn = (file: string, room: ModRoom, known: KnownNames): { path: string; problem: ModProblem }[] => {
  const alone: ModRoom = { ...room, objects: [], chests: [], people: undefined };
  const good: ModRoom = { ...alone, like: undefined, changes: GOOD_ROOM, door: undefined };
  const found = (path: string, given: ModRoom): { path: string; problem: ModProblem }[] => {
    const problem = roomProblem(file, given, known);
    return problem === null ? [] : [{ path, problem }];
  };
  return [
    ...found(room.like === undefined ? 'changes' : 'like', alone),
    ...room.objects.flatMap((one, at) => found(`objects.${at}`, { ...good, objects: [one] })),
    ...room.chests.flatMap((one, at) => found(`chests.${at}`, { ...good, chests: [one] })),
    ...(room.people ?? []).flatMap((one, at) => found(`people.${at}`, { ...(room.like === undefined ? good : { ...good, like: GOOD_ROOM, changes: undefined }), people: [one] })),
  ];
};

const findingsOf = (file: string, text: string, known: KnownNames): ModFinding[] => {
  const { lines, fault } = jsonPlaces(text);
  const json = jsonOf(text);
  if (fault !== null || 'detail' in json) return [];
  const read = modRoomSchema.safeParse(json.value);
  if (read.success) return [
    ...problemsIn(file, read.data, known).map(({ path, problem }): ModFinding => ({ level: 'error', file, line: lineOfPath(lines, path), problem })),
    ...offFloor(read.data).map(({ path, at }): ModFinding => ({ level: 'warning', file, line: lineOfPath(lines, path), problem: { kind: 'off-floor', detail: at.join(', ') } })),
  ];
  const faults = read.error.issues.flatMap((issue) => (issue.code === 'unrecognized_keys'
    ? issue.keys.map((key) => ({ path: [...issue.path, key], detail: `no field "${key}"` }))
    : [{ path: issue.path, detail: `${issue.path.join('.')} cannot be ${shownValue(json.value, issue.path) ?? 'missing'}` }]));
  return faults.map(({ path, detail }) => ({ level: 'error', file, line: lineOfPath(lines, path.join('.')), problem: { kind: 'bad-room', file, detail } }));
};

const roomFindings = ({ manifest: { rooms, people, items }, files }: CheckInput): ModFinding[] => rooms.flatMap((name) => {
  const file = fileOfRoom(name);
  const text = textIn(files, file);
  return text === null ? [] : findingsOf(file, text, { people, items });
});

export { roomFindings };
