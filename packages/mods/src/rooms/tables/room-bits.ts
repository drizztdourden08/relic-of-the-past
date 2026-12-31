/* @layer packages @kind logic */
import { ROOM_NUMBERS } from '../mod-rooms.constants';

const roomBits = (numbers: readonly number[]): number => numbers.reduce((bits, number) => bits | (1 << (number - ROOM_NUMBERS.first)), 0);

export { roomBits };
