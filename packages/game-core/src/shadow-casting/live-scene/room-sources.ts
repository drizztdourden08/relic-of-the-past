/* @layer bridge-wasm @kind logic */
import { addedLampsOf, roomLightsOf } from '@rotp/game-data/light-data';
import { lightSwitches } from '../../light-switches';
import type { ShadowCastingProject } from '../../shadow-casting-types';
import type { CoreRoom } from '../core-frame';
import type { RoomSources } from '../room-scene';

const roomSources = ({ lights: kinds, rooms }: ShadowCastingProject, { index, isDark }: Pick<CoreRoom, 'index' | 'isDark'>): RoomSources => {
  const { lights = [], painted = null } = roomLightsOf(index) ?? {};
  return { room: index, kinds, lights, painted, added: isDark || !lightSwitches.addedLamps ? [] : addedLampsOf(index), fix: rooms.rooms[index] ?? {} };
};

export { roomSources };
