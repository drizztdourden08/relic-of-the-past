/* @layer renderer-other @kind logic */
import { KEY_KIND, KEY_SECRET, SECRET_STORE } from './secret-store.constants';
import type { PhoneKey } from './secret-store.type';

const phoneKeyOf = async (key: JsonWebKey): Promise<PhoneKey | null> => {
  if (key.x === undefined) return null;
  return { publicKey: key.x, signing: await crypto.subtle.importKey('jwk', key, KEY_KIND, false, ['sign']) };
};

const loadPhoneKey = async (profileId: string): Promise<PhoneKey | null> => {
  const name = `${KEY_SECRET}${profileId}`;
  const { value } = await SECRET_STORE.get({ name });
  if (value !== null) return phoneKeyOf(JSON.parse(value) as JsonWebKey);
  const pair = await crypto.subtle.generateKey(KEY_KIND, true, ['sign', 'verify']) as CryptoKeyPair;
  const key = await crypto.subtle.exportKey('jwk', pair.privateKey);
  await SECRET_STORE.set({ name, value: JSON.stringify(key) });
  return phoneKeyOf(key);
};

export { loadPhoneKey };
