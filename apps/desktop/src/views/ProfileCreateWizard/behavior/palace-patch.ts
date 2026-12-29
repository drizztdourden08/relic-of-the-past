/* @layer renderer-components @kind logic */
import { OPTIONS_SLICE } from '@drizztdourden08/brock-randomizer/renderer';
import { FOUR_SWORD_PALACE_KEY } from '@rotp/randomizer';
import type { ProfileWizardValues } from '../ProfileCreateWizard.type';

const overridesOf = (slice: object): object =>
  ('overrides' in slice && typeof slice.overrides === 'object' && slice.overrides !== null ? slice.overrides : {});

const palacePatch = (values: ProfileWizardValues, palace: boolean): Partial<ProfileWizardValues> => {
  const slice = values[OPTIONS_SLICE];
  if (typeof slice !== 'object' || slice === null) return { palace };
  return { palace, [OPTIONS_SLICE]: { ...slice, overrides: { ...overridesOf(slice), [FOUR_SWORD_PALACE_KEY]: palace } } };
};

export { palacePatch };
