/* @layer renderer-components @kind logic */
import { wizardInitialSlices } from '@drizztdourden08/brock-react';
import type { ProfileWizardStepDef } from '@drizztdourden08/brock-react';
import type { RaceSetup } from '@rotp/run-record';
import { freshRaceDraft } from '@app/race-draft';
import { FRESH_ONLINE_DRAFT } from '@app/race-online';
import { copiedRaceValues } from './copied-race-values';
import type { ProfileWizardValues } from '../ProfileCreateWizard.type';

const initialProfileValues = (modules: readonly ProfileWizardStepDef[], copied: RaceSetup | null): ProfileWizardValues => ({
  name: '',
  rom: '',
  preset: 'enhanced',
  language: '',
  msuPack: '',
  palace: false,
  runTimer: true,
  runSaveStates: true,
  runLoadPenalty: 0,
  runTurbo: true,
  runCheats: true,
  ...wizardInitialSlices(modules),
  race: freshRaceDraft(copied),
  online: FRESH_ONLINE_DRAFT,
  ...(copied === null ? {} : copiedRaceValues(copied)),
});

export { initialProfileValues };
