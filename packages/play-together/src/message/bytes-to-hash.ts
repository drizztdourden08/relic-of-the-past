/* @layer shared-together @kind logic */
import { HEX_PER_BYTE } from './message.constants';

const bytesToHash = (bytes: Uint8Array): string =>
  Array.from(bytes, (byte) => byte.toString(16).padStart(HEX_PER_BYTE, '0')).join('');

export { bytesToHash };
