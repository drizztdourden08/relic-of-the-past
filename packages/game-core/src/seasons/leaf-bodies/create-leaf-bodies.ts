/* @layer bridge-wasm @kind logic */
import { windNow } from '../../wind-now';
import { createLeafDice, GROUND, SPOT_PARTS } from '../leaf-land';
import type { LeafLand } from '../leaf-land';
import { createAir } from '../season-air';
import { addBody } from './add-body';
import { fallFromTrees } from './fall-from-trees';
import { BLOWING, KICK, LEFT_OUT, LOW_AIR, LOW_PX, MOST_BODIES, PLACE_PARTS, SEEN_MARGIN, SPEED_PARTS, STILL_SPEED, STREAM, WAKE_AT } from './leaf-bodies.constants';
import type { BodyStore, LeafBodies, LeafBody, LeafStep, Push } from './leaf-bodies.type';
import { loadBody } from './load-body';
import { moveBody } from './move-body';
import { pushBody } from './push-body';
import { saveBody } from './save-body';

const emptyStore = (): BodyStore => ({
  count: 0, next: 0, places: new Float32Array(MOST_BODIES * PLACE_PARTS), looks: new Float32Array(MOST_BODIES * PLACE_PARTS),
  speeds: new Float32Array(MOST_BODIES * SPEED_PARTS), makes: new Float32Array(MOST_BODIES * PLACE_PARTS), resting: new Uint8Array(MOST_BODIES),
});

const createLeafBodies = (first: LeafLand, home: readonly [x: number, y: number], isSpring: boolean): LeafBodies => {
  const store = emptyStore(), air = createAir(), dice = createLeafDice(home[0] + 1, home[1]), spots = isSpring ? first.petals : first.leaves;
  const now = { land: first, picture: 0, moving: 0 }, push: Push = { x: 0, y: 0, up: 0, isHit: false };
  const body: LeafBody = { x: 0, y: 0, z: 0, across: 0, down: 0, up: 0, mass: 1, grip: 1, phase: 0, tumble: 0 };
  for (let at = 0; at < spots.length; at += SPOT_PARTS) addBody(store, { x: spots[at] ?? 0, y: spots[at + 1] ?? 0, z: 0, tone: spots[at + 2] ?? 0, drawing: spots[at + 3] ?? 0 }, dice);

  const feel = (slot: number): void => {
    const { peak, strength } = windNow.now(), x = body.x + home[0], y = body.y + home[1], stirred = air.at(x, y, body.z, slot, body.phase / (Math.PI * 2));
    const wind = peak > BLOWING || store.resting[slot] === 0 ? windNow.at(x, y) : null, low = body.z < LOW_PX ? LOW_AIR : 1;
    push.x = stirred.x + (wind?.x ?? 0) * low;
    push.y = stirred.y + (wind?.y ?? 0) * low;
    push.up = stirred.up + (wind && strength > STREAM.from ? wind.wave * (strength - STREAM.from) * STREAM.lift : 0);
    push.isHit = stirred.kick > 0;
    if (!push.isHit) return;
    const force = (): number => stirred.kick * (KICK.least + dice.next() * KICK.more) / body.mass;
    body.across = body.across * KICK.kept + stirred.kickX * force();
    body.down = body.down * KICK.kept + stirred.kickY * force();
    body.up = Math.max(body.up, (KICK.up + dice.next() * KICK.upMore) * stirred.kick);
  };

  const staysDown = (): boolean =>
    !push.isHit && (push.x * push.x + push.y * push.y) * body.grip < WAKE_AT.square * body.mass * (WAKE_AT.least + WAKE_AT.more * body.phase / (Math.PI * 2));

  const stepBody = (slot: number): void => {
    loadBody(store, slot, body);
    feel(slot);
    if (store.resting[slot] === 1 && staysDown()) return;
    now.moving += 1;
    const cell = Math.floor(body.y) * now.land.width + Math.floor(body.x), isWet = now.land.ground[cell] === GROUND.water;
    pushBody(body, push, { picture: now.picture, isWet, dice });
    const ground = moveBody(body, now.land), speed = Math.hypot(body.across, body.down) + Math.abs(body.up);
    saveBody(store, slot, body, body.z <= 0 && speed < STILL_SPEED && ground !== GROUND.water && ground !== GROUND.face);
  };

  const isOut = (slot: number, [left, top, right, bottom]: LeafStep['seen']): boolean => {
    const x = store.places[slot * PLACE_PARTS] ?? 0, y = store.places[slot * PLACE_PARTS + 1] ?? 0;
    return x < left - SEEN_MARGIN || x > right + SEEN_MARGIN || y < top - SEEN_MARGIN || y > bottom + SEEN_MARGIN;
  };

  const isKept = (slot: number, kept: number): boolean => kept >= 1 || (slot * LEFT_OUT) % 1 <= kept;

  return {
    places: store.places,
    looks: store.looks,
    count: () => store.count,
    moving: () => now.moving,
    settleOn: (land) => { now.land = land; },
    step: (step) => {
      now.picture += 1;
      now.moving = 0;
      air.next(step.stir);
      fallFromTrees(store, now.land, step, { air: windNow.now(), dice });
      for (let slot = 0; slot < store.count; slot += 1) if (isKept(slot, step.kept) && (store.resting[slot] === 0 || !isOut(slot, step.seen))) stepBody(slot);
    },
  };
};

export { createLeafBodies };
