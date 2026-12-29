/* @layer electron-main @kind logic */
import { createPrivateKey, createPublicKey, generateKeyPairSync, sign } from 'node:crypto';
import type { KeyObject } from 'node:crypto';
import type { SecretStore } from '@drizztdourden08/brock-secrets/main';
import { isRaceSignText } from '@rotp/race-lobby';
import { KEY_SECRET } from './race-keys.constants';
import type { RaceKeys } from './race-keys.type';

const fromStored = (text: string): KeyObject => createPrivateKey({ key: Buffer.from(text, 'base64'), format: 'der', type: 'pkcs8' });

const storedText = (key: KeyObject): string => key.export({ format: 'der', type: 'pkcs8' }).toString('base64');

const publicPart = (key: KeyObject): string | null => createPublicKey(key).export({ format: 'jwk' }).x ?? null;

const createRaceKeys = (secrets: Pick<SecretStore, 'canStore' | 'delete' | 'get' | 'has' | 'set'>): RaceKeys => {
  const known = new Map<string, Promise<KeyObject | null>>();

  const load = async (profileId: string): Promise<KeyObject | null> => {
    const name = `${KEY_SECRET}${profileId}`;
    if (await secrets.has(name)) {
      const text = await secrets.get(name);
      return text === null ? null : fromStored(text);
    }
    const { privateKey } = generateKeyPairSync('ed25519');
    if (secrets.canStore()) await secrets.set(name, storedText(privateKey));
    return privateKey;
  };

  const keyOf = (profileId: string): Promise<KeyObject | null> => {
    const key = known.get(profileId) ?? load(profileId).catch(() => null);
    known.set(profileId, key);
    return key;
  };

  return {
    publicKey: async (profileId) => {
      const key = await keyOf(profileId);
      return key === null ? null : publicPart(key);
    },
    sign: async (profileId, text) => {
      if (!isRaceSignText(text)) return null;
      const key = await keyOf(profileId);
      return key === null ? null : sign(null, Buffer.from(text, 'utf8'), key).toString('base64url');
    },
    forget: async (profileId) => {
      known.delete(profileId);
      await secrets.delete(`${KEY_SECRET}${profileId}`);
    },
  };
};

export { createRaceKeys };
