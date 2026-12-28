/* @layer bridge-wasm @kind logic */
import { screenForEntrance } from '@rotp/game-data';
import { resolved } from './resolved';
import { roomTarget } from './room-target';
import type { ResolvedTarget } from './resolve-target.type';

const entranceTarget = (room: number, entranceId: number): ResolvedTarget => {
  const screen = screenForEntrance(entranceId, room);
  return screen ? resolved({ kind: 'room', room }, screen.name, screen.id) : roomTarget(room);
};

export { entranceTarget };
