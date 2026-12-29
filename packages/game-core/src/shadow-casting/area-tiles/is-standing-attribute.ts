/* @layer bridge-wasm @kind logic */
import { STANDING_ATTRIBUTES } from './area-tiles.constants';

const isStandingAttribute = (attribute: number): boolean => STANDING_ATTRIBUTES.has(attribute);

export { isStandingAttribute };
