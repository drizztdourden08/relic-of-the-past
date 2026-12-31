/* @layer bridge-wasm @kind logic */
import { CASTLE_PALACE, SEWERS_PALACE } from './key-palace.constants';

const keyPalaceOf = (palace: number): number => (palace === CASTLE_PALACE ? SEWERS_PALACE : palace);

export { keyPalaceOf };
