/* @layer renderer-components @kind logic */
import type { RaceSetup } from '@rotp/run-record';
import type { ProfileRandomizerConfig } from '@app/profiles/types';
import { hostedConfig } from './hosted-config';

const guestConfig = (
  randomizer: ProfileRandomizerConfig | undefined, { hiddenSeed, items }: RaceSetup, playerName: string,
): ProfileRandomizerConfig | undefined => {
  if (randomizer === undefined || hiddenSeed === null) return undefined;
  const drawn = { ...randomizer, seed: hiddenSeed };
  return items === 'archipelago' ? hostedConfig(drawn, playerName) : drawn;
};

export { guestConfig };
