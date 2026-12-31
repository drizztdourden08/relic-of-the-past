/* @layer bridge-wasm @kind logic */
import { MAKE, PLACE_PARTS, SPEED_PARTS } from './leaf-bodies.constants';
import type { BodyStore, LeafBody } from './leaf-bodies.type';

const loadBody = ({ places, speeds, makes }: BodyStore, slot: number, body: LeafBody): LeafBody => {
  const place = slot * PLACE_PARTS, speed = slot * SPEED_PARTS, at = (values: Float32Array, index: number): number => values[index] ?? 0;
  body.x = at(places, place);
  body.y = at(places, place + 1);
  body.z = at(places, place + 2);
  body.across = at(speeds, speed);
  body.down = at(speeds, speed + 1);
  body.up = at(speeds, speed + 2);
  body.mass = at(makes, place + MAKE.mass);
  body.grip = at(makes, place + MAKE.grip);
  body.phase = at(makes, place + MAKE.phase);
  body.tumble = at(makes, place + MAKE.tumble);
  return body;
};

export { loadBody };
