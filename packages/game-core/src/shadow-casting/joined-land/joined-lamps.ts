/* @layer bridge-wasm @kind logic */
import type { LightScene, SceneLamp, ScenePiece } from '../height-scene';
import { nearestLamps } from './nearest-lamps';

const joinedLamps = (pieces: readonly ScenePiece[], size: Pick<LightScene, 'width' | 'height'>): SceneLamp[] => nearestLamps(pieces.flatMap(({ left, top, scene }) => scene.lamps.map((lamp): SceneLamp => {
  const { x, y } = lamp, moved = { ...lamp, x: x + left, y: y + top, at: [x, y] as const };
  return lamp.top === undefined ? moved : { ...moved, top: lamp.top + top };
})), size);

export { joinedLamps };
