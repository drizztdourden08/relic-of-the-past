/* @layer renderer-other @kind logic */
import { Capacitor } from '@capacitor/core';
import { isRaceSignText } from '@rotp/race-lobby';
import type { RacePlaceTokens } from '@app/ipc/race-keys-contract.type';
import type { RaceKeysPort } from '../../../race-keys-port.type';
import { loadPhoneKey } from './load-phone-key';
import { KEY_KIND, KEY_SECRET, PLACE_SECRET, SECRET_STORE } from './secret-store.constants';
import type { PhoneKey } from './secret-store.type';

const base64Url = (bytes: Uint8Array): string =>
  btoa(String.fromCharCode(...bytes)).replaceAll('+', '-').replaceAll('/', '_').replaceAll('=', '');

const createCapacitorRaceKeys = (): RaceKeysPort => {
  const known = new Map<string, Promise<PhoneKey | null>>();
  const keyOf = (profileId: string): Promise<PhoneKey | null> => {
    const key = known.get(profileId) ?? (Capacitor.isPluginAvailable('SecretStore') ? loadPhoneKey(profileId).catch(() => null) : Promise.resolve(null));
    known.set(profileId, key);
    return key;
  };
  return {
    publicKey: async (profileId) => (await keyOf(profileId))?.publicKey ?? null,
    sign: async (profileId, text) => {
      const key = isRaceSignText(text) ? await keyOf(profileId) : null;
      if (key === null) return null;
      return base64Url(new Uint8Array(await crypto.subtle.sign(KEY_KIND, key.signing, new TextEncoder().encode(text))));
    },
    readPlace: async (profileId) => {
      const { value } = await SECRET_STORE.get({ name: `${PLACE_SECRET}${profileId}` });
      return value === null ? null : JSON.parse(value) as RacePlaceTokens;
    },
    keepPlace: async (profileId, place) => {
      await SECRET_STORE.set({ name: `${PLACE_SECRET}${profileId}`, value: JSON.stringify(place) });
      return true;
    },
    forget: async (profileId) => {
      known.delete(profileId);
      await Promise.all([KEY_SECRET, PLACE_SECRET].map((head) => SECRET_STORE.remove({ name: `${head}${profileId}` })));
    },
  };
};

export { createCapacitorRaceKeys };
