/* @layer bridge-wasm @kind state */
import type { FluidNow } from './fluid-now.type';

const fluidNow: FluidNow = { parts: 0, lands: [], rooms: [], below: null, isCovered: false, zoom: null, view: null, old: null, hasLitCover: false };

export { fluidNow };
