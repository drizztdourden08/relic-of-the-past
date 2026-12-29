/* @layer renderer-lib @kind logic */
import type { MapDoor } from '@rotp/game-data';
import { FIRST_DOOR_BIT } from './map-view.constants';

const isUnlocked = ({ index }: MapDoor, word: number): boolean => index !== undefined && (word & (FIRST_DOOR_BIT >> index)) !== 0;

export { isUnlocked };
