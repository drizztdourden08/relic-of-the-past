/* @layer shared-game @kind logic */
import type { SlotKey } from '../location-key.type';

const minigameSlotKey = (game: string, number: number): SlotKey => `slot-minigame-${game}-${number}`;

export { minigameSlotKey };
