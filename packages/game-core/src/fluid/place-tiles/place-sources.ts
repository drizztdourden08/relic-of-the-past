/* @layer bridge-wasm @kind state */
import type { PlaceSources } from './place-sources.type';

const placeSources: PlaceSources = { live: () => null, kept: () => null, around: () => [], ahead: () => [], view: () => null, isOpen: () => true };

export { placeSources };
