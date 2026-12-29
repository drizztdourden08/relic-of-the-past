/* @layer renderer-components @kind types */
import type { ProfileWizardValues, UpdateValues } from '../../ProfileCreateWizard.type';

type PlayKind = 'normal' | 'online' | 'archipelia' | 'race';

type PlayItems = 'original' | 'randomizer';

interface PlayStepProps {
  values: ProfileWizardValues;
  update: UpdateValues;
}

export type { PlayItems, PlayKind, PlayStepProps };
