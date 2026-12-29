/* @layer bridge-wasm @kind logic */
import { KEY_RADIX } from './object-finding.constants';

const tileKey = (hash: number): string => hash.toString(KEY_RADIX);

export { tileKey };
