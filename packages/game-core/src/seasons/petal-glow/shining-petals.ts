/* @layer bridge-wasm @kind logic */
import type { LeafPatch } from '../leaf-paint';
import { placeDice } from '../season-land/place-dice';
import { GLOW_PX, MOST_SHINING, PETAL_LIGHTS, POINT_PARTS, SHINING_SHARE, SHINING_TURN } from './petal-glow.constants';
import type { PetalOffer, ShiningPetals } from './petal-glow.type';

const isNear = ({ width, height }: PetalOffer, across: number, down: number): boolean =>
  across > -GLOW_PX && down > -GLOW_PX && across < width + GLOW_PX && down < height + GLOW_PX;

const shiningPetals = (): ((offer: PetalOffer) => ShiningPetals) => {
  const found: ShiningPetals = { points: new Float32Array(MOST_SHINING * POINT_PARTS), count: 0 };

  const isSeen = ({ land }: LeafPatch, x: number, y: number, high: number): boolean => {
    const cell = Math.floor(y - high) * land.width + Math.floor(x);
    return (land.foot[cell] ?? 0) <= y + 1;
  };

  const add = (patch: LeafPatch, slot: number, offer: PetalOffer): void => {
    const { bodies: { places, looks }, home } = patch, at = slot * POINT_PARTS, light = PETAL_LIGHTS.get(looks[at] ?? -1);
    const x = places[at] ?? 0, y = places[at + 1] ?? 0, high = places[at + 2] ?? 0, across = x + home[0] - offer.left, down = y - high + home[1] - offer.top;
    if (light === undefined || !isNear(offer, across, down) || !isSeen(patch, x, y, high)) return;
    found.points.set([Math.floor(across) + 0.5, Math.floor(down) + 0.5, light, slot], found.count * POINT_PARTS);
    found.count += 1;
  };

  return (offer) => {
    found.count = 0;
    for (const patch of offer.patches) {
      const count = patch.bodies.count();
      for (let slot = 0; slot < count && found.count < MOST_SHINING; slot += 1) if (placeDice(slot, slot, SHINING_TURN) < SHINING_SHARE * offer.lying) add(patch, slot, offer);
    }
    return found;
  };
};

export { shiningPetals };
