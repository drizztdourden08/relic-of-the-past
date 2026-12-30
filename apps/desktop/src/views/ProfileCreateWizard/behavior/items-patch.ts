/* @layer renderer-components @kind logic */
import type { PlayItems } from '../sub-components/PlayStep/PlayStep.type';
import type { ProfileWizardValues } from '../ProfileCreateWizard.type';
import { play } from './play';

const itemsPatch = (values: ProfileWizardValues, items: PlayItems): Partial<ProfileWizardValues> => {
  const { online } = values;
  const hosted = items === 'shared' || items === 'own-copy';
  return {
    ...play.formPatch(values, { enabled: items !== 'original' }),
    online: { ...online, hosted, form: hosted ? items : online.form },
  };
};

export { itemsPatch };
