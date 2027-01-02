/* @layer bridge-wasm @kind logic */
import { placeSources } from './place-sources';

const isPreparing = (): boolean => placeSources.ahead().length === 0 && placeSources.soon().length > 0;

export { isPreparing };
