/* @layer bridge-wasm @kind logic */
import type { LightScene } from '../height-scene';
import type { FrameLight } from './frame-light.type';
import { groundAt } from './ground-at';
import { HAND_BACK_PX, HAND_STEPS, HIGHEST_STEP } from './renderer.constants';
import type { StandingCast } from './renderer.type';

const handPlace = (scene: LightScene, casts: readonly StandingCast[], { x, y, carrier }: FrameLight): readonly [x: number, y: number] => {
  const body = casts.find(({ number }) => number === carrier);
  if (!body) return [x, y];
  const goal = [body.x, body.foot + HAND_BACK_PX] as const;
  const isFree = (share: number): boolean => groundAt(scene, x + (goal[0] - x) * share, y + (goal[1] - y) * share) <= body.ground + HIGHEST_STEP;
  const share = HAND_STEPS.find(isFree) ?? 1;
  return [x + (goal[0] - x) * share, y + (goal[1] - y) * share];
};

export { handPlace };
