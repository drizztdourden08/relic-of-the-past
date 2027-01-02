/* @layer bridge-wasm @kind logic */
import { sceneValue } from '../height-scene';
import type { LightScene } from '../height-scene';
import { groundAt } from './ground-at';
import { BESIDE_COVER, DECK_NEAR_PX } from './renderer.constants';
import type { LampSpot } from './renderer.type';

const landBeside = (scene: LightScene, x: number, y: number): number => Math.min(...BESIDE_COVER.map((down) => groundAt(scene, x, y + down)));

const lampGround = (scene: LightScene, { x, y, isCovered, body }: LampSpot): number => {
  if (body && !isCovered) return body.ground;
  const ground = isCovered ? landBeside(scene, x, y) : groundAt(scene, x, y);
  if (!body) return ground;
  const col = Math.min(scene.width - 1, Math.max(0, Math.round(x))), row = Math.min(scene.height - 1, Math.max(0, Math.round(y)));
  const bottom = sceneValue(scene, 'plan', 1, [col, row]), top = sceneValue(scene, 'plan', 2, [col, row]);
  return top > bottom && Math.abs(top - body.ground) <= DECK_NEAR_PX ? body.ground : ground;
};

export { lampGround };
