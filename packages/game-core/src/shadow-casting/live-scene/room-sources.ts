/* @layer bridge-wasm @kind logic */
import { addedLampsOf } from '@rotp/game-data/light-data';
import { lightRoomOf, lightRooms, lightsOfRoom } from '../../light-rooms';
import { lightSwitches } from '../../light-switches';
import type { ShadowCastingProject } from '../../shadow-casting-types';
import type { CoreRoom } from '../core-frame';
import { correctsSprites } from '../room-scene/corrects-sprites';
import type { RoomSources } from '../room-scene';

const roomSources = ({ lights: kinds, rooms }: ShadowCastingProject, { index, isDark }: Pick<CoreRoom, 'index' | 'isDark'>): RoomSources => {
  const { lights = [], painted = null } = lightsOfRoom(index) ?? {}, like = lightRoomOf(index), hasAdded = !isDark && lightSwitches.addedLamps && lightRooms.added.get(index)?.isBare !== true;
  return { room: index, realFire: lightSwitches.realFire, correctsSprites: correctsSprites(), kinds, lights, painted, added: hasAdded ? addedLampsOf(like) : [], fix: rooms.rooms[like] ?? {} };
};

export { roomSources };
