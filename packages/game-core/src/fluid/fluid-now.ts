/* @layer bridge-wasm @kind state */
import type { FluidNow } from './fluid-now.type';

const fluidNow: FluidNow = { parts: 0, lands: [], rooms: [], below: null, isCovered: false, zoom: null, view: null, old: null, shares: 0, isVeiled: false, hasLitCover: false, hasLight: false };

export { fluidNow };
