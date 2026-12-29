/* @layer renderer-components @kind logic */
import { OPTIONS_SLICE, RANDOMIZER_SLICE } from '@drizztdourden08/brock-randomizer/renderer';
import type { RaceSetup } from '@rotp/run-record';
import { startOfSetup } from '@app/race-draft';
import type { ProfileWizardValues } from '../ProfileCreateWizard.type';

const copiedRaceValues = (copied: RaceSetup): Partial<ProfileWizardValues> => ({
  ...startOfSetup(copied).play,
  [RANDOMIZER_SLICE]: { enabled: copied.items === 'randomizer', seed: '', mode: 'local' },
  [OPTIONS_SLICE]: { overrides: { ...copied.options } },
});

export { copiedRaceValues };
