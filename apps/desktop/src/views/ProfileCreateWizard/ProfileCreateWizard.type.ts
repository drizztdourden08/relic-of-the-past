/* @layer renderer-components @kind types */
import type { I18n, Text } from '@drizztdourden08/brock-core/i18n';
import type { WizardApi } from '@drizztdourden08/tessera/composites';
import type { ProfileWizardStepDef } from '@drizztdourden08/brock-react';
import type { RaceSetup } from '@rotp/run-record';
import type { OpenLobbyInput } from '@app/game/race-lobby';
import type { RacePlaceTokens } from '@app/ipc/race-keys-contract.type';
import type { CreateProfileOptions, CreateProfileResult } from '@app/profiles/types';
import type { ProfilePresetId } from '@app/views/DataManager/sub-components/profile-manager/profile-presets';
import type { RaceDraft } from '@app/race-draft';
import type { RaceOnlineDraft } from '@app/race-online';
import type { ProfileLanguage } from '@app/views/DataManager/sub-components/profile-language.type';

type ProfileWizardValues = Record<string, unknown> & {
  name: string;
  rom: string;
  preset: ProfilePresetId;
  language: string;
  msuPack: string;
  palace: boolean;
  runTimer: boolean;
  runSaveStates: boolean;
  runLoadPenalty: number;
  runTurbo: boolean;
  runCheats: boolean;
  race: RaceDraft;
  online: RaceOnlineDraft;
};

interface PalaceFacts {
  hasSupplement: boolean;
  experimental: boolean;
  preset: ProfilePresetId;
}

interface PalaceOffer {
  available: boolean;
  note: string;
}

type ProfileWizardApi = WizardApi<ProfileWizardValues>;

type UpdateValues = (patch: Partial<ProfileWizardValues>) => void;

type RomLanguages = ReadonlyMap<string, string | null>;

interface TextLanguageContext {
  romLanguage: string | null;
  languages: readonly ProfileLanguage[];
}

interface StepContext {
  t: I18n['t'];
  text: (value: Text) => string;
  joining: number | null;
  modules: readonly ProfileWizardStepDef[];
}

interface CreateContext {
  text: (value: Text) => string;
  experimental: boolean;
  modules: readonly ProfileWizardStepDef[];
  signal: AbortSignal;
  onCreateProfile: (opts: CreateProfileOptions) => Promise<CreateProfileResult>;
}

interface HostedRace {
  made: CreateProfileOptions & { race: RaceSetup };
  hosted: OpenLobbyInput['hosted'];
}

type OnlineOptions = { ok: true; opts: CreateProfileOptions; place: RacePlaceTokens | null } | { ok: false; text: Text };

interface ProfileCreateWizardProps {
  readyRoms: RomDisplayInfo[];
  languages: ProfileLanguage[];
  msuPacks: Array<{ name: string }>;
  onCreateProfile: (opts: CreateProfileOptions) => Promise<CreateProfileResult>;
  onCancel: () => void;
  onCreated: (profileId: string) => void;
  copiedRace?: RaceSetup | null;
}

interface UseProfileWizardParams extends Pick<ProfileCreateWizardProps, 'readyRoms' | 'languages' | 'copiedRace'> {
  onCreateProfile: (opts: CreateProfileOptions) => Promise<CreateProfileResult>;
  onCreated: (profileId: string) => void;
}

export type {
  CreateContext, HostedRace, OnlineOptions, PalaceFacts, PalaceOffer, ProfileCreateWizardProps, ProfileWizardApi, ProfileWizardValues, RomLanguages, StepContext,
  TextLanguageContext, UpdateValues, UseProfileWizardParams,
};
