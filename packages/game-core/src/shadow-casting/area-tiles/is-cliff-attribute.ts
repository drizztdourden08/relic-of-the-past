/* @layer bridge-wasm @kind logic */
import { CLIFF_ATTRIBUTES } from './area-tiles.constants';

const isCliffAttribute = (attribute: number): boolean => CLIFF_ATTRIBUTES.has(attribute);

export { isCliffAttribute };
