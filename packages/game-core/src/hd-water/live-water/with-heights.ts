/* @layer bridge-wasm @kind logic */
import type { KnownPlace } from './live-water.type';

const withHeights = (place: KnownPlace): KnownPlace => {
  const heights = place.nextHeights?.() ?? null;
  return heights ? { ...place, nextHeights: null, grounds: place.grounds.map((ground) => ({ ...ground, heights })) } : place;
};

export { withHeights };
