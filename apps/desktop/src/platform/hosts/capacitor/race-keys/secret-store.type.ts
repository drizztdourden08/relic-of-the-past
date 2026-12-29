/* @layer renderer-other @kind types */
interface StoredSecret {
  stored: boolean;
  value: string | null;
}

interface SecretStorePlugin {
  set: (secret: { name: string; value: string }) => Promise<void>;
  get: (wanted: { name: string }) => Promise<StoredSecret>;
  remove: (wanted: { name: string }) => Promise<void>;
}

interface PhoneKey {
  publicKey: string;
  signing: CryptoKey;
}

export type { PhoneKey, SecretStorePlugin, StoredSecret };
