/* @layer renderer-lib @kind logic */
import { togglesWithTricks } from '@rotp/features';
import type { GameSettings } from '@rotp/features';
import type { RaceSetup } from '@rotp/run-record';
import { tricksOfProfile } from '@app/randomizer/options/tricks-of-profile';
import type { RaceSetupSource } from './race-draft.type';

const withSeedSettings = (settings: RaceSetup['settings'], randomizer: RaceSetupSource['randomizer']): RaceSetup['settings'] => {
  const tricks = tricksOfProfile({ randomizer });
  const { vanillaSafe: _never, ...frozen } = randomizer?.frozenSettings ?? {};
  if (tricks.length === 0) return { ...settings, ...frozen };
  return {
    ...settings,
    ...frozen,
    bugFixToggles: togglesWithTricks(settings.bugFixToggles as GameSettings['bugFixToggles'], tricks),
  };
};

export { withSeedSettings };
