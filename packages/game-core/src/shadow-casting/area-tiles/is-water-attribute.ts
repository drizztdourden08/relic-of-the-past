/* @layer bridge-wasm @kind logic */
import { DEEP_WATER_ATTRIBUTE, SHALLOW_WATER_ATTRIBUTE } from './area-tiles.constants';

const isWaterAttribute = (attribute: number): boolean => attribute === DEEP_WATER_ATTRIBUTE || attribute === SHALLOW_WATER_ATTRIBUTE;

export { isWaterAttribute };
