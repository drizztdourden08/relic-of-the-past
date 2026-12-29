/* @layer renderer-other @kind types */
import type { RacePlaceTokens } from '@app/ipc/race-keys-contract.type';

interface RaceKeysPort {
  publicKey: (profileId: string) => Promise<string | null>;
  sign: (profileId: string, text: string) => Promise<string | null>;
  readPlace: (profileId: string) => Promise<RacePlaceTokens | null>;
  keepPlace: (profileId: string, place: RacePlaceTokens) => Promise<boolean>;
  forget: (profileId: string) => Promise<void>;
}

export type { RaceKeysPort };
