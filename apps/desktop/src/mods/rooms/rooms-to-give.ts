/* @layer renderer-app @kind store */
import type { GivenRooms } from './give-rooms.type';

const roomsToGive: { current: GivenRooms | null } = { current: null };

export { roomsToGive };
