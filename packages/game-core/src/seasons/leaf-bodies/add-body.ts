/* @layer bridge-wasm @kind logic */
import { FULL_TURN } from '../leaf-land/leaf-land.constants';
import { GRIP, MASS, MOST_BODIES, PLACE_PARTS, SPEED_PARTS } from './leaf-bodies.constants';
import type { BodyStore, LaidLeaf, LeafDice } from './leaf-bodies.type';

const freeSlot = (store: BodyStore): number => {
  if (store.count < MOST_BODIES) {
    store.count += 1;
    return store.count - 1;
  }
  store.next = (store.next + 1) % MOST_BODIES;
  return store.next;
};

const addBody = (store: BodyStore, { x, y, z, tone, drawing }: LaidLeaf, { next }: LeafDice): void => {
  const slot = freeSlot(store), isResting = z > 0 ? 0 : 1;
  store.places.set([x, y, z, 0], slot * PLACE_PARTS);
  store.looks.set([tone, drawing, 0, isResting], slot * PLACE_PARTS);
  store.speeds.set([0, 0, 0], slot * SPEED_PARTS);
  store.makes.set([MASS.least + next() * MASS.more, GRIP.least + next() * GRIP.more, next() * FULL_TURN, next() * PLACE_PARTS], slot * PLACE_PARTS);
  store.resting[slot] = isResting;
};

export { addBody };
