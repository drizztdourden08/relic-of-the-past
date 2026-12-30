/* @layer renderer-lib @kind logic */
import { normalizeLobbyCode } from '@drizztdourden08/archipelia-lobby-protocol';
import { CODE_ROUNDS, HOME_CONTEXT, KEY_BITS } from './home-link.constants';

const bytesOf = (text: string): Uint8Array<ArrayBuffer> => new TextEncoder().encode(text);

const hexOf = (bytes: ArrayBuffer): string => [...new Uint8Array(bytes)].map((byte) => byte.toString(16).padStart(2, '0')).join('');

const homeProofOf = async (code: string, salt: Uint8Array<ArrayBuffer>, fingerprint: string): Promise<string | null> => {
  const plain = normalizeLobbyCode(code);
  if (plain === null) return null;
  const secret = await crypto.subtle.importKey('raw', bytesOf(plain), 'PBKDF2', false, ['deriveBits']);
  const key = await crypto.subtle.deriveBits({ name: 'PBKDF2', hash: 'SHA-256', salt, iterations: CODE_ROUNDS }, secret, KEY_BITS);
  const signing = await crypto.subtle.importKey('raw', key, { name: 'HMAC', hash: 'SHA-256' }, false, ['sign']);
  return hexOf(await crypto.subtle.sign('HMAC', signing, bytesOf(`${HOME_CONTEXT}\n${fingerprint}`)));
};

export { homeProofOf };
