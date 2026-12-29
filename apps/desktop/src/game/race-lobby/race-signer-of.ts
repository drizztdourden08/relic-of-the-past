/* @layer renderer-lib @kind logic */
import { getPlatform } from '@drizztdourden08/brock-react';
import type { RaceSigner } from '@rotp/race-lobby';

const raceSignerOf = async (profileId: string): Promise<RaceSigner | undefined> => {
  const { raceKeys } = getPlatform();
  const publicKey = await raceKeys?.publicKey(profileId).catch(() => null) ?? null;
  if (raceKeys === undefined || publicKey === null) return undefined;
  return {
    publicKey,
    sign: async (text) => {
      const signature = await raceKeys.sign(profileId, text);
      if (signature === null) throw new Error('The race key did not sign.');
      return signature;
    },
  };
};

export { raceSignerOf };
