/* @layer shared-game @kind logic */
import type { SlotKey } from '../location-key.type';

const riddleKey = (riddle: number): SlotKey => `slot-riddle-${riddle}`;

export { riddleKey };
