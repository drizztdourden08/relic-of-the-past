/* @layer bridge-wasm @kind logic */
import { landsToCome } from './lands-to-come';

const isFlying = (): boolean => landsToCome().length > 0;

export { isFlying };
