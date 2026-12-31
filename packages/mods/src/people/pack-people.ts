/* @layer packages @kind logic */
import type { ModPerson } from './mod-person.type';
import { PERSON_BYTES, WAYS_IN_FILE } from './mod-people.constants';

const packPeople = (people: readonly { person: ModPerson; line: number }[]): Uint8Array =>
  Uint8Array.from(people.flatMap(({ person: { height, turns, frames, pace }, line }) =>
    [line & 0xff, line >> 8, height, turns ? WAYS_IN_FILE.length : 1, frames, pace, ...new Array<number>(PERSON_BYTES - 6).fill(0)]));

export { packPeople };
