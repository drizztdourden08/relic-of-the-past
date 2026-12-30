/* @layer renderer-components @kind logic */
import { isValidSlotName } from '@drizztdourden08/brock-randomizer/archipelago';
import type { ProfileRandomizerConfig } from '@app/profiles/types';
import { SLOT_UNTIL_START } from '../ProfileCreateWizard.constants';
import { SLOT_NAME_LENGTH } from '../sub-components/PlayStep/PlayStep.constants';
import { onlineRaceConfig } from './online-race-config';

const hostedConfig = (randomizer: ProfileRandomizerConfig, playerName: string): ProfileRandomizerConfig => {
  const name = playerName.trim().slice(0, SLOT_NAME_LENGTH).trim();
  return onlineRaceConfig(randomizer, { slotName: isValidSlotName(name) ? name : SLOT_UNTIL_START });
};

export { hostedConfig };
