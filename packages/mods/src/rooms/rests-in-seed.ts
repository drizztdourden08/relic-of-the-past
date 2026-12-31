/* @layer packages @kind logic */
import type { ModRooms } from './mod-room.type';

const restsInSeed = (rooms: ModRooms): boolean => Object.values(rooms).some(({ changes, door }) => changes !== undefined || door !== undefined);

export { restsInSeed };
