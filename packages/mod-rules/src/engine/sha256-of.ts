/* @layer packages @kind logic */
import { HEX, HEX_DIGITS } from './sha256.constants';

const sha256Of = async (bytes: Uint8Array<ArrayBuffer>): Promise<string> => {
  const digest = new Uint8Array(await crypto.subtle.digest('SHA-256', bytes));
  return [...digest].map((byte) => byte.toString(HEX).padStart(HEX_DIGITS, '0')).join('');
};

export { sha256Of };
