/* @layer bridge-wasm @kind state */
import type { PlaceSources } from './place-sources.type';

const placeSources: PlaceSources = { live: () => null, kept: () => null, around: () => [], isOpen: () => true };

export { placeSources };
