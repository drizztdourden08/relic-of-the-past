/* @layer bridge-wasm @kind logic */
import { POSSESSION_BYTES } from './possession-bytes.constants';

const isPossessionByte = (bufferIndex: number | undefined): boolean =>
  bufferIndex !== undefined && POSSESSION_BYTES.has(bufferIndex);

export { isPossessionByte };
