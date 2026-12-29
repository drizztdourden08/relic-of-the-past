/* @layer electron-main @kind types */
interface RaceKeys {
  publicKey: (profileId: string) => Promise<string | null>;
  sign: (profileId: string, text: string) => Promise<string | null>;
  forget: (profileId: string) => Promise<void>;
}

export type { RaceKeys };
