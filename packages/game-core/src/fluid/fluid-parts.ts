/* @layer bridge-wasm @kind logic */
import { fluidNow } from './fluid-now';

const fluidParts = (): number => fluidNow.parts;

export { fluidParts };
