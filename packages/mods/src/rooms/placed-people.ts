/* @layer packages @kind logic */
import { PERSON_TYPE } from '../people/mod-people.constants';
import { personCode } from '../people/person-code';
import type { ModRoom } from './mod-room.type';
import type { PlacedPerson } from './tables/room-tables.type';

const placedPeople = (people: ModRoom['people'], numbers: Readonly<Record<string, number>>): PlacedPerson[] | undefined =>
  people?.flatMap((one): PlacedPerson[] => {
    const { at, below } = one;
    if ('type' in one) return [{ type: one.type, at, below, code: 0 }];
    const number = numbers[one.person];
    return number === undefined ? [] : [{ type: PERSON_TYPE, at, below, code: personCode(number) }];
  });

export { placedPeople };
