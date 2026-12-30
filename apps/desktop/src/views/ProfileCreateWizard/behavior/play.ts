/* @layer renderer-components @kind logic */
import { RANDOMIZER_SLICE } from '@drizztdourden08/brock-randomizer/renderer';
import type { ProfileWizardValues } from '@drizztdourden08/brock-react';
import { wizardFactsOf } from '@app/randomizer/wizard/wizard-facts-of';
import type { RaceRole } from '@app/race-online';
import type { PlayKind } from '../sub-components/PlayStep/PlayStep.type';

const isRaceOn = ({ race }: ProfileWizardValues): boolean =>
  typeof race === 'object' && race !== null && 'on' in race && race.on === true;

const playKindOf = (values: ProfileWizardValues): PlayKind => {
  if (isRaceOn(values)) return 'race';
  const { enabled, mode } = wizardFactsOf(values);
  return enabled && mode !== 'local' ? mode : 'normal';
};

const roleOf = (values: ProfileWizardValues): RaceRole | null => {
  const { online } = values;
  if (!isRaceOn(values) || typeof online !== 'object' || online === null || !('company' in online) || online.company !== 'others') return null;
  return 'role' in online && online.role === 'guest' ? 'guest' : 'host';
};

const inRoom = (values: ProfileWizardValues): boolean => {
  const { online } = values;
  return roleOf(values) !== null && typeof online === 'object' && online !== null && 'via' in online && online.via === 'archipelago';
};

const inHostedRoom = (values: ProfileWizardValues): boolean => {
  const { online } = values;
  if (roleOf(values) !== 'host' || inRoom(values) || !wizardFactsOf(values).enabled) return false;
  return typeof online === 'object' && online !== null && 'hosted' in online && online.hosted === true;
};

const choosesItems = (values: ProfileWizardValues): boolean => {
  const kind = playKindOf(values);
  if (kind === 'normal') return true;
  return kind === 'race' && roleOf(values) !== 'guest' && !inRoom(values);
};

const formPatch = (values: ProfileWizardValues, patch: { enabled?: boolean; mode?: string; seed?: string }): Partial<ProfileWizardValues> => {
  const form = values[RANDOMIZER_SLICE];
  return { [RANDOMIZER_SLICE]: { ...(typeof form === 'object' ? form : {}), ...patch } };
};

const play = { kindOf: playKindOf, isRace: isRaceOn, roleOf, inRoom, inHostedRoom, choosesItems, formPatch };

export { play };
