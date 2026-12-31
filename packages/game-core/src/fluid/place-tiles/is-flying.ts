/* @layer bridge-wasm @kind logic */
import { placeSources } from './place-sources';

const isFlying = (): boolean => placeSources.ahead().length > 0;

export { isFlying };
