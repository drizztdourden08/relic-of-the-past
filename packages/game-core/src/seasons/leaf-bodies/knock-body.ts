/* @layer bridge-wasm @kind logic */
import type { LeafDice } from '../leaf-land';
import type { Air } from '../season-air';
import { KICK } from './leaf-bodies.constants';
import type { LeafBody } from './leaf-bodies.type';

const knockBody = (body: LeafBody, { kick, kickX, kickY }: Air, { next }: LeafDice): void => {
  const force = (): number => kick * (KICK.least + next() * KICK.more) / body.mass;
  body.across = body.across * KICK.kept + kickX * force();
  body.down = body.down * KICK.kept + kickY * force();
  body.up = Math.max(body.up, (KICK.up + next() * KICK.upMore) * kick);
};

export { knockBody };
