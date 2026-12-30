/* @layer renderer-components @kind types */
import type { RaceRoomForm } from '@rotp/randomizer';
import type { RaceOnlineDraft } from '@app/race-online';
import type { ProfileWizardValues, UpdateValues } from '../../ProfileCreateWizard.type';

type PlayKind = 'normal' | 'online' | 'archipelia' | 'race';

type PlayItems = 'original' | 'randomizer' | RaceRoomForm;

interface PlayStepProps {
  values: ProfileWizardValues;
  update: UpdateValues;
}

interface RaceServerProps {
  online: RaceOnlineDraft;
  onChange: (patch: Partial<RaceOnlineDraft>) => void;
}

export type { PlayItems, PlayKind, PlayStepProps, RaceServerProps };
