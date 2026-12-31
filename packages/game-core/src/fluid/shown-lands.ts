/* @layer bridge-wasm @kind logic */
import { fluidNow } from './fluid-now';

const shownLands = (): readonly number[] => fluidNow.lands;

export { shownLands };
