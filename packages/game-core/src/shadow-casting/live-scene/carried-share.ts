/* @layer bridge-wasm @kind logic */
import { roomLightsOf } from '@rotp/game-data/light-data';
import type { RoomSettings } from '../../shadow-casting-types';
import { nightShare } from '../day-cycle';
import { CARRIED_LEVEL, MOST_CARRIED } from './live-scene.constants';
import { roomBase } from './room-base';

const carriedShare = (rooms: RoomSettings, room: number, hour: number): number => {
  const { lampsByDay, lamps } = roomBase(rooms, roomLightsOf(room)?.place, room), night = nightShare(hour);
  return Math.min(MOST_CARRIED, CARRIED_LEVEL / Math.max(0.1, lampsByDay * (1 - night) + lamps * night));
};

export { carriedShare };
