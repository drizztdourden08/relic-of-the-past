/* @layer bridge-wasm @kind logic */
import { roomLightsOf } from '@rotp/game-data';
import type { ShadowCastingProject } from '../../shadow-casting-types';
import type { RoomSources } from '../room-scene';
import { addedIn } from './added-in';

const roomSources = ({ lights: kinds, rooms }: ShadowCastingProject, index: number): RoomSources => {
  const { lights = [], painted = null } = roomLightsOf(index) ?? {};
  return { kinds, lights, painted, added: addedIn(rooms, index), fix: rooms.rooms[index] ?? {} };
};

export { roomSources };
