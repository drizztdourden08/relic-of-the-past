/* @layer bridge-wasm @kind logic */
import { FRESH_MS } from './petal-glow.constants';
import type { PetalOffer } from './petal-glow.type';

const now: { offer: PetalOffer | null } = { offer: null };

const petalOffer = {
  make: (offer: PetalOffer | null): void => { now.offer = offer; },
  at: (time: number): PetalOffer | null => (now.offer && Math.abs(time - now.offer.time) < FRESH_MS ? now.offer : null),
};

export { petalOffer };
