/* @layer bridge-wasm @kind logic */
import type { LightScene } from '../height-scene';
import type { FrameLight } from './frame-light.type';
import { groundAt } from './ground-at';
import { HAND_BACK_PX, HAND_DOWN_PX, HAND_STEPS, HIGHEST_STEP } from './renderer.constants';
import type { StandingCast } from './renderer.type';

const handPlace = (scene: LightScene, casts: readonly StandingCast[], { x, y, carrier }: FrameLight): readonly [x: number, y: number] => {
  const body = casts.find(({ number }) => number === carrier);
  if (!body) return [x, y];
  const goal = [body.x, body.foot + HAND_BACK_PX] as const;
  const places = [
    ...HAND_STEPS.map((share) => [x + (goal[0] - x) * share, y + (goal[1] - y) * share] as const),
    ...HAND_DOWN_PX.map((down) => [goal[0], goal[1] + down] as const),
  ];
  return places.find((place) => groundAt(scene, ...place) <= body.ground + HIGHEST_STEP) ?? goal;
};

export { handPlace };
