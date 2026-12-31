/* @layer packages @kind logic */
import type { RoomTables } from './room-tables.type';

const entranceCount = ({ kEntranceData_rooms: rooms }: Pick<RoomTables, 'kEntranceData_rooms'>): number => rooms.length / 2;

export { entranceCount };
