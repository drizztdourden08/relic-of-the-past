/* @layer renderer-lib @kind logic */
import type { MapDoor } from '@rotp/game-data';

const FIRST_DOOR_BIT = 0x8000;

const isUnlocked = ({ index }: MapDoor, word: number): boolean => index !== undefined && (word & (FIRST_DOOR_BIT >> index)) !== 0;

const isLocked = (door: MapDoor, word: number): boolean => (door.kind === 'small-key' || door.kind === 'big-key') && !isUnlocked(door, word);

export { isLocked, isUnlocked };
