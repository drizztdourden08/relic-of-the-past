/* @layer renderer-other @kind constants */
import { registerPlugin } from '@capacitor/core';
import type { SecretStorePlugin } from './secret-store.type';

const SECRET_STORE = registerPlugin<SecretStorePlugin>('SecretStore');

const KEY_SECRET = 'race-key-';

const PLACE_SECRET = 'race-place-';

const KEY_KIND = 'Ed25519';

export { KEY_KIND, KEY_SECRET, PLACE_SECRET, SECRET_STORE };
