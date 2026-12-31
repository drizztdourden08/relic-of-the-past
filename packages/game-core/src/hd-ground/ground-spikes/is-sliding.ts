/* @layer bridge-wasm @kind logic */
import { ATTRIBUTE_MASK, SLIDING_ATTRIBUTE } from './ground-spikes.constants';

const isSliding = (word: number, attributes: Uint8Array): boolean => attributes[word & ATTRIBUTE_MASK] === SLIDING_ATTRIBUTE;

export { isSliding };
