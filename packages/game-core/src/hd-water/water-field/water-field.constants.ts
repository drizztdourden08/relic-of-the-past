/* @layer bridge-wasm @kind constants */
import type { ByteTexture } from './water-field.type';

const JOIN_ROUNDS = 12;
const NO_HEIGHTS: ByteTexture = { data: new Uint8Array(1), width: 1, height: 1 };

export { JOIN_ROUNDS, NO_HEIGHTS };
