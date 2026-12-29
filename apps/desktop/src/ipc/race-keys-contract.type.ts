/* @layer shared-types @kind types */
interface RacePlaceTokens {
  joinToken?: string;
  hostToken?: string;
  token?: string;
}

interface RaceKeysInvokeContract {
  'race:publicKey': (profileId: string) => Promise<string | null>;
  'race:sign': (profileId: string, text: string) => Promise<string | null>;
  'race:readPlace': (profileId: string) => Promise<RacePlaceTokens | null>;
  'race:keepPlace': (profileId: string, place: RacePlaceTokens) => Promise<boolean>;
  'race:forget': (profileId: string) => Promise<void>;
}

export type { RaceKeysInvokeContract, RacePlaceTokens };
