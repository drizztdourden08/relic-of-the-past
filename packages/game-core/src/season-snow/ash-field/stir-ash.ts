/* @layer bridge-wasm @kind logic */
import type { Body, FieldStep } from '../snow-field';
import { BANG, BLADE, FRAMES, LANDING, PACE, STEP } from './ash-field.constants';
import { liftAsh } from './lift-ash';
import type { AshState } from './ash-field.type';
import { puffAsh } from './puff-ash';

const landOn = (state: AshState, { x, y, halfWidth, halfDepth, weight }: Body): void => {
  const mass = liftAsh(state, { x, y, halfWidth: halfWidth * LANDING.wide, halfDepth: halfDepth * LANDING.deep, share: LANDING.share });
  puffAsh(state, { x, y, mass, many: LANDING.many, ring: LANDING.ring * Math.sqrt(weight), up: LANDING.up, wide: halfWidth * LANDING.start });
};

const runThrough = (state: AshState, { key, x, y, across, down, halfWidth, halfDepth }: Body): void => {
  const speed = Math.hypot(across, down), isFast = speed > STEP.fast, pace = isFast ? PACE.fast : PACE.walk, isDue = isFast || Math.floor(state.seconds * FRAMES) % STEP.every === 0;
  if (speed < STEP.slow) return;
  const patch = { x, y, share: Math.min(STEP.mostShare, speed * pace.share), halfWidth: STEP.wide + halfWidth * pace.wide, halfDepth: STEP.deep + halfDepth * pace.deep };
  const mass = liftAsh(state, patch) + (state.carried.get(key) ?? 0);
  state.carried.set(key, isDue ? 0 : mass);
  if (!isDue) return;
  puffAsh(state, {
    x: x - across * STEP.behind, y: y - down, mass, many: pace.many, across: across * pace.carry, down: down * pace.carry, up: pace.up, spread: pace.spread, wide: pace.start,
  });
};

const swing = (state: AshState, { blade }: FieldStep): void => {
  if (!blade) return;
  const { x, reach, angle, arc } = blade, y = blade.y - 1 + BLADE.down, far = reach * BLADE.reach;
  const mass = liftAsh(state, { x, y, halfWidth: reach * BLADE.wide, halfDepth: reach * BLADE.deep, share: BLADE.share }, { angle, arc });
  for (let count = 0; mass > 0 && count < BLADE.many; count += 1) {
    const turn = angle + (state.dice() - 0.5) * arc, across = Math.cos(turn), down = Math.sin(turn);
    puffAsh(state, { x: x + across * far, y: y + down * far * BLADE.flat, mass: mass / BLADE.many, many: 1, across: across * BLADE.across, down: down * BLADE.downward, up: BLADE.up, spread: BLADE.spread, wide: BLADE.wander });
  }
};

const explode = (state: AshState, { bangs }: FieldStep): void => {
  for (const { x, y } of bangs) puffAsh(state, { x, y: y - 1, mass: liftAsh(state, { x, y: y - 1, ...BANG }), many: BANG.many, ring: BANG.ring, up: BANG.up, wide: BANG.wide });
};

const stirAsh = (state: AshState, step: FieldStep): void => {
  for (const body of step.bodies) {
    const moved = { ...body, y: body.y - 1 };
    if (body.height > 0 || body.gait === 'fly' || body.gait === 'still') continue;
    if (body.landed > 0) landOn(state, moved);
    else runThrough(state, moved);
  }
  swing(state, step);
  explode(state, step);
};

export { stirAsh };
