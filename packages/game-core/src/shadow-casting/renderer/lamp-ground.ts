/* @layer bridge-wasm @kind logic */
import { PLAN_CHANNELS } from '../height-scene';
import type { LightScene } from '../height-scene';
import { groundAt } from './ground-at';
import { DECK_NEAR_PX } from './renderer.constants';
import type { StandingCast } from './renderer.type';

const lampGround = (scene: LightScene, body: StandingCast | undefined, x: number, y: number): number => {
  const ground = groundAt(scene, x, y);
  if (!body) return ground;
  const col = Math.min(scene.width - 1, Math.max(0, Math.round(x))), row = Math.min(scene.height - 1, Math.max(0, Math.round(y)));
  const [, bottom = 0, top = 0] = scene.plan.subarray((row * scene.width + col) * PLAN_CHANNELS, (row * scene.width + col + 1) * PLAN_CHANNELS);
  return top > bottom && Math.abs(top - body.ground) <= DECK_NEAR_PX ? body.ground : ground;
};

export { lampGround };
