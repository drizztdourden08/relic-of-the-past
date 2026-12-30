/* @layer bridge-wasm @kind logic */
import type { RoomLight } from '@rotp/game-data';
import type { LightKind } from '../../shadow-casting-types';
import type { SceneLamp } from '../height-scene';
import { LIVE_KINDS } from './room-scene.constants';

const roomLamps = (lights: readonly RoomLight[], kinds: readonly LightKind[]): SceneLamp[] => lights.flatMap(({ kind: id, x, y, height }) => {
  const kind = LIVE_KINDS.has(id) ? undefined : kinds.find((known) => known.id === id);
  return kind ? [{ x, y, height, radius: kind.reach, strength: kind.strength, color: kind.color }] : [];
});

export { roomLamps };
