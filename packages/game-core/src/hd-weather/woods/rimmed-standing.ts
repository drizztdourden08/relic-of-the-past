/* @layer bridge-wasm @kind logic */
import { rimmedGround } from './rimmed-ground';
import { risesOf } from './rises-of';
import { shareFeet } from './share-feet';
import { shelterOf } from './shelter-of';
import { RIM_PX } from './woods.constants';
import type { ColoredStanding, GroundLook, InSteps } from './woods.type';

const rimmedStanding = (own: GroundLook, beside: readonly GroundLook[]): InSteps<ColoredStanding> => {
  const { width, height, home, colors } = own, across = width + 2 * RIM_PX, made: { rise: Uint8Array | null } = { rise: null };
  return () => {
    if (!made.rise) {
      const { ground } = rimmedGround(own, beside);
      made.rise = risesOf(ground, across);
      return null;
    }
    const shared = shareFeet(made.rise, across), rise = new Uint8Array(width * height);
    for (let row = 0; row < height; row += 1) rise.set(shared.subarray((row + RIM_PX) * across + RIM_PX, (row + RIM_PX) * across + RIM_PX + width), row * width);
    return { width, height, home, rise, colors, shelter: shelterOf(rise, width, height) };
  };
};

export { rimmedStanding };
