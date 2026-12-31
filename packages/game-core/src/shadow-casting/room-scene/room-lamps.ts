/* @layer bridge-wasm @kind logic */
import type { RoomLight } from '@rotp/game-data';
import type { LightKind } from '../../shadow-casting-types';
import type { SceneLamp } from '../height-scene';
import { HEARTH_FRONT, LIVE_KINDS, WAYS } from './room-scene.constants';

const roomLamps = (lights: readonly RoomLight[], kinds: readonly LightKind[]): SceneLamp[] => lights.flatMap(({ kind: id, x, y, height, faces }) => {
  const kind = LIVE_KINDS.has(id) ? undefined : kinds.find((known) => known.id === id);
  const out = id === 'hearth' ? HEARTH_FRONT : 0, way = WAYS.get(faces) ?? [0, 0];
  return kind ? [{ x: x + way[0] * out, y: y + way[1] * out, height, radius: kind.reach, strength: kind.strength, color: kind.color, isFire: kind.isFire }] : [];
});

export { roomLamps };
