/* @layer bridge-wasm @kind logic */
import { kindsInSteps } from '../ground-kinds';
import type { GroundKinds } from '../ground-kinds';
import { roomInSteps } from '../room-floors';
import type { GroundOrder } from './live-ground.type';

const makeGround = ({ tiles, parts, isRoom }: GroundOrder): GroundKinds => {
  const next = isRoom ? roomInSteps(tiles, parts) : kindsInSteps(tiles, parts);
  let ground = next();
  while (!ground) ground = next();
  return ground;
};

export { makeGround };
