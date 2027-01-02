/* @layer bridge-wasm @kind logic */
import { environmentSpriteParts } from './environment-sprite-parts';

const correctsSprites = (): boolean => (environmentSpriteParts() & 8) !== 0;

export { correctsSprites };
