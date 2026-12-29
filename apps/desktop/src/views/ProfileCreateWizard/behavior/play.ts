/* @layer renderer-components @kind logic */
import { RANDOMIZER_SLICE } from '@drizztdourden08/brock-randomizer/renderer';
import type { ProfileWizardValues } from '@drizztdourden08/brock-react';
import { wizardFactsOf } from '@app/randomizer/wizard/wizard-facts-of';
import type { PlayKind } from '../sub-components/PlayStep/PlayStep.type';

const isRaceOn = ({ race }: ProfileWizardValues): boolean =>
  typeof race === 'object' && race !== null && 'on' in race && race.on === true;

const playKindOf = (values: ProfileWizardValues): PlayKind => {
  if (isRaceOn(values)) return 'race';
  const { enabled, mode } = wizardFactsOf(values);
  return enabled && mode !== 'local' ? mode : 'normal';
};

const formPatch = (values: ProfileWizardValues, patch: { enabled?: boolean; mode?: string; seed?: string }): Partial<ProfileWizardValues> => {
  const form = values[RANDOMIZER_SLICE];
  return { [RANDOMIZER_SLICE]: { ...(typeof form === 'object' ? form : {}), ...patch } };
};

const play = { kindOf: playKindOf, isRace: isRaceOn, formPatch };

export { play };
