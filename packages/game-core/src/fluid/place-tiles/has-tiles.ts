/* @layer bridge-wasm @kind logic */
import { placeSources } from './place-sources';

const hasTiles = (area: number): boolean => placeSources.kept(area) !== null || placeSources.live(area) !== null;

export { hasTiles };
