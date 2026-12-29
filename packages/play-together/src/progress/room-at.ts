/* @layer shared-together @kind logic */
import { BANK_FIRST_ROOM, DOOR_ROOMS, PLACE } from './progress.constants';

const roomAt = (at: number): number | null => {
  if (at < DOOR_ROOMS * 2) return Math.floor(at / 2);
  return at >= PLACE.bank && at < PLACE.bankFlags ? BANK_FIRST_ROOM + Math.floor((at - PLACE.bank) / 2) : null;
};

export { roomAt };
