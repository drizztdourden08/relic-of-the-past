/* @layer shared-together @kind logic */
import { BANK_FIRST_ROOM, PLACE } from './progress.constants';

const placeOfRoom = (room: number): number => (room < BANK_FIRST_ROOM ? room * 2 : PLACE.bank + (room - BANK_FIRST_ROOM) * 2);

export { placeOfRoom };
