/* @layer bridge-wasm @kind logic */
import { fluidNow } from './fluid-now';

const shareForLayers = (share: number): number => (fluidNow.hasLitCover && share > 0 ? 1 : share);

export { shareForLayers };
