/* @layer bridge-wasm @kind logic */
import type { LeafDice } from '../leaf-land';
import { AFLOAT, DRAG, FALL_DRAG, FLUTTER, FRICTION, GRAVITY, HOP, WATER_FRICTION } from './leaf-bodies.constants';
import type { LeafBody, Push } from './leaf-bodies.type';

const float = (body: LeafBody, { up }: Push, picture: number): void => {
  const beat = body.phase + picture * (FLUTTER.turn + body.grip * FLUTTER.perGrip);
  body.across += Math.cos(beat) * FLUTTER.across * body.grip;
  body.down += Math.sin(beat * FLUTTER.slow) * FLUTTER.down;
  body.up += up / body.mass - GRAVITY;
  body.up -= body.up * Math.abs(body.up) * (body.up < 0 ? FALL_DRAG.sinking : FALL_DRAG.rising) / body.mass;
};

const swim = (body: LeafBody, picture: number): void => {
  const beat = body.phase + picture * (AFLOAT.turn + body.grip * AFLOAT.perGrip);
  body.across = body.across * WATER_FRICTION + Math.cos(beat) * AFLOAT.across;
  body.down = body.down * WATER_FRICTION + Math.sin(beat * AFLOAT.slow) * AFLOAT.down;
};

const slide = (body: LeafBody, push: Push, { next }: LeafDice): void => {
  const lift = push.up + (next() < HOP.share ? (push.x * push.x + push.y * push.y) * HOP.perSquare : 0);
  if (lift > GRAVITY * body.mass * HOP.least) body.up = Math.min(HOP.most, lift * (HOP.base + next() * HOP.more));
  body.across *= FRICTION;
  body.down *= FRICTION;
};

const pushBody = (body: LeafBody, push: Push, { picture, isWet, dice }: { picture: number; isWet: boolean; dice: LeafDice }): void => {
  const isFlying = body.z > 0.02 || body.up > 0, acrossAir = push.x - body.across, downAir = push.y - body.down;
  const isAfloat = isWet && !isFlying && !push.isHit;
  const drag = (isAfloat ? AFLOAT.air : 1) * Math.min(DRAG.most, (isFlying ? DRAG.flying : DRAG.lying) * Math.hypot(acrossAir, downAir) / body.mass + (isFlying ? DRAG.always : 0));
  body.across += acrossAir * drag;
  body.down += downAir * drag;
  if (isFlying) float(body, push, picture);
  else if (isAfloat) swim(body, picture);
  else slide(body, push, dice);
};

export { pushBody };
