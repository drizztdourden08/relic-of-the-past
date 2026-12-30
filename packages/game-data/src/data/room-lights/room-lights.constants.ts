/* @layer shared-game-data @kind constants */
import type { RoomLightFile } from './room-lights.type';

const ROOM_LIGHT_FILES = import.meta.glob<RoomLightFile>('../../../data/room-lights.json', { eager: true, import: 'default' });
const MIRRORED = 1;
const FLIPPED = 2;

export { FLIPPED, MIRRORED, ROOM_LIGHT_FILES };
