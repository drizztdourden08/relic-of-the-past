/* @layer bridge-wasm @kind logic */
import { fluidNow } from './fluid-now';

const flightZoom = (): number | null => fluidNow.zoom;

export { flightZoom };
