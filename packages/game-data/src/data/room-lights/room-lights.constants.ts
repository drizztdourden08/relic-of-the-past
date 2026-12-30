/* @layer shared-game-data @kind constants */
import type { RoomLightFile, RoomLightWay, RoomWall } from './room-lights.type';

const ROOM_LIGHT_FILES = import.meta.glob<RoomLightFile>('../../../data/room-lights.json', { eager: true, import: 'default' });
const MIRRORED = 1;
const FLIPPED = 2;
const WALL_OF_WAY: Record<RoomLightWay, RoomWall | null> = { south: 'back', north: 'front', east: 'left', west: 'right', up: null };

export { FLIPPED, MIRRORED, ROOM_LIGHT_FILES, WALL_OF_WAY };
