/* @layer bridge-wasm @kind logic */
import type { RoomLight } from '@rotp/game-data';
import { lightSwitches } from '../../light-switches';
import type { LightKind } from '../../shadow-casting-types';
import type { SceneLamp } from '../height-scene';
import { FORGE_FRONT } from './room-scene.constants';

const forgeLamps = (lights: readonly RoomLight[], kinds: readonly LightKind[]): SceneLamp[] => {
  const kind = lightSwitches.realFire ? kinds.find(({ id }) => id === 'hearth') : undefined;
  if (!kind) return [];
  const { reach, strength, color, isFire } = kind;
  return lights.filter((light) => light.kind === 'furnace').map(({ x, y, height }) => ({ x, y: y + FORGE_FRONT, height, radius: reach, strength, color, isFire, coals: `${String(x)},${String(y)}` }));
};

export { forgeLamps };
