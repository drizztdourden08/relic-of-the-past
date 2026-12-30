/* @layer bridge-wasm @kind logic */
import { blueCasts } from './blue-casts';
import { bodiesOf } from './bodies-of';
import { followBody } from './follow-body';
import { lifeLists } from './life-lists';
import { crownSplash, FALL, FALL_MS, OUT, OUT_MS } from './splashes';
import { pushesOf } from './pushes-of';
import { stampBody } from './stamp-body';
import { stripSplashes } from './strip-splashes';
import { PARTS, PUSH_LIMIT } from './water-life.constants';
import type { Body, BodyPast, LifeFrame, LifeKeeper, Push, Splash, StampLayer } from './water-life.type';

const createLifeKeeper = (): LifeKeeper => {
  const pasts = new Map<string, BodyPast>();
  let splashes: Splash[] = [];

  const stampSplashes = (layer: StampLayer, { left, top, time }: LifeFrame): void => {
    splashes = splashes.filter(({ kind, start }) => time >= start && time - start < (kind === 'fall' ? FALL.length * FALL_MS : OUT.length * OUT_MS));
    for (const { kind, x, foot, radius, start } of splashes) {
      const phase = Math.floor((time - start) / (kind === 'fall' ? FALL_MS : OUT_MS));
      crownSplash({ layer, x: Math.round(x - left), y: Math.round(foot - top) - 1, radius: Math.min(14, Math.max(4, radius)), phase, way: [0, 1] }, kind);
    }
  };

  const follow = (frame: LifeFrame, body: Body): { past: BodyPast; pushes: Push[] } => {
    const before = pasts.get(body.key), { past, splash } = followBody(body, before, frame);
    pasts.set(body.key, past);
    if (splash) splashes.push(splash);
    return { past, pushes: pushesOf({ body, before, past, splash }) };
  };

  return {
    follow: (frame) => {
      const { width, height, time } = frame, bodies = bodiesOf(frame, blueCasts(frame));
      const stamps: StampLayer = { data: new Uint8Array(width * height), width, height };
      const pushes: Push[] = [];
      stripSplashes(frame, bodies, stamps);
      for (const body of bodies) {
        const { past, pushes: own } = follow(frame, body);
        pushes.push(...own);
        if (body.isAtWater && !body.isFlat) stampBody(stamps, body, past, time);
      }
      stampSplashes(stamps, frame);
      const list = new Float32Array(PUSH_LIMIT * PARTS);
      list.set(pushes.slice(0, PUSH_LIMIT).flat());
      return { stamps, ...lifeLists(bodies), pushes: list };
    },
  };
};

export { createLifeKeeper };
