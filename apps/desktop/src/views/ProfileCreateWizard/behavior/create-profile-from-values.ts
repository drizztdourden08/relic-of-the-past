/* @layer renderer-components @kind logic */
import { wizardCreateOptions } from '@drizztdourden08/brock-react';
import type { CreateOutcome } from '@drizztdourden08/tessera/composites';
import type { CreateProfileOptions } from '@app/profiles/types';
import { applyProfilePreset } from '@app/views/DataManager/sub-components/profile-manager/profile-presets';
import type { CreateContext, ProfileWizardValues } from '../ProfileCreateWizard.type';
import { createOnlineRace } from './create-online-race';
import { play } from './play';
import { raceCreateOptions } from './race-create-options';
import { roomRaceOptions } from './room-race-options';
import { timerConfigOf } from './timer-config-of';

const optionsOf = async (values: ProfileWizardValues, opts: CreateProfileOptions): Promise<CreateProfileOptions> => {
  if (!values.race.on) return opts;
  return play.inRoom(values) ? roomRaceOptions(values, opts) : raceCreateOptions(values, opts);
};

const createProfileFromValues = async (values: ProfileWizardValues, context: CreateContext): Promise<CreateOutcome> => {
  const { name, rom, preset, language, msuPack, palace } = values;
  const { experimental, modules, onCreateProfile, signal } = context;
  const overrides = { ...applyProfilePreset(preset), ...timerConfigOf(values), extraDungeon: palace };
  const opts: CreateProfileOptions = {
    name: name.trim(),
    romFile: rom,
    language: language || undefined,
    msuPack: msuPack || undefined,
    ...wizardCreateOptions(modules, values),
    initialConfig: experimental ? { ...overrides, developerToolsEnabled: true, experimentalFeaturesEnabled: true } : overrides,
    signal,
  };
  if (play.roleOf(values) !== null && !play.inRoom(values)) return createOnlineRace(values, opts, context);
  const result = await onCreateProfile(await optionsOf(values, opts));
  return result.success ? { success: true, id: result.profile.id } : { success: false, error: result.error };
};

export { createProfileFromValues };
