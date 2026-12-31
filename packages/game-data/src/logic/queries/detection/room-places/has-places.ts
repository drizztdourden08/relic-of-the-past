/* @layer shared-logic @kind logic */
import { ROOM_PLACES } from './room-places.constants';

const hasPlaces = (roomIndex: number): boolean => roomIndex in ROOM_PLACES;

export { hasPlaces };
