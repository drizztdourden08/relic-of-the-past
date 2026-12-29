/* @layer renderer-components @kind hook */
import { useCallback, useMemo, useState } from 'react';
import { OPTIONS_STEP_ID, useRollProgress } from '@drizztdourden08/brock-randomizer/renderer';
import { useModuleWizardSteps, useSettings, useT, useText } from '@drizztdourden08/brock-react';
import { useWizard } from '@drizztdourden08/tessera/composites';
import { experimentalFeaturesEnabled } from '@rotp/features';
import type { AppSettings } from '@app/settings.type';
import { errorText } from '@app/storage/localized-error';
import { getRomLanguage } from '@app/storage/roms-store';
import { FIRST_OPTION_TAB } from '@app/views/DataManager/sub-components/profile-manager/randomizer-options/option-tabs.constants';
import type { PanelTab } from '@app/views/DataManager/sub-components/profile-manager/RandomizerOptionsPanel.type';
import type { ProfileWizardApi, ProfileWizardValues, UseProfileWizardParams } from '../ProfileCreateWizard.type';
import { createProfileFromValues } from './create-profile-from-values';
import { initialProfileValues } from './initial-profile-values';
import { leavingStopsCreating } from './leaving-stops-creating';
import { profileWizardSteps } from './profile-wizard-steps';
import { useForgetCancelledJoin } from './useForgetCancelledJoin';
import { useRomLanguages } from './useRomLanguages';
import { whileJoining } from './while-joining';
import { withStepFacts } from './with-step-facts';
import { withTextLanguage } from './with-text-language';

const useProfileWizard = (params: UseProfileWizardParams) => {
  const { readyRoms, languages, onCreateProfile, onCreated, copiedRace = null } = params;
  const t = useT();
  const { settings } = useSettings<AppSettings>();
  const experimental = experimentalFeaturesEnabled(settings);
  const moduleSteps = useModuleWizardSteps();
  const [optionTab, setOptionTab] = useState<PanelTab>(FIRST_OPTION_TAB);
  const joining = useRollProgress((state) => state.fraction);
  const modules = useMemo(() => moduleSteps.map(withStepFacts(t)), [moduleSteps, t]);
  const [initialValues] = useState(() => initialProfileValues(modules, copiedRace));
  const romLanguages = useRomLanguages(readyRoms);
  const text = useText();
  const steps = useMemo(() => profileWizardSteps({ joining, modules, t, text }), [joining, modules, t, text]);

  const handleFinish = useCallback(async (values: ProfileWizardValues, signal: AbortSignal) => {
    try {
      const romLanguage = romLanguages.get(values.rom) ?? await getRomLanguage(values.rom);
      return await createProfileFromValues(withTextLanguage(values, { romLanguage, languages }), { experimental, modules, onCreateProfile, signal, text });
    } catch (error) {
      return { success: false as const, error: text(errorText(error)) };
    }
  }, [experimental, languages, modules, onCreateProfile, romLanguages, text]);

  const api = useWizard({ steps, initialValues, onFinish: handleFinish, onFinished: onCreated });
  useForgetCancelledJoin(api);
  const wizard = useMemo<ProfileWizardApi>(() => {
    const romLanguage = romLanguages.get(api.values.rom) ?? null;
    return { ...api, values: withTextLanguage(api.values, { romLanguage, languages }) };
  }, [api, languages, romLanguages]);
  const frame = useMemo(() => whileJoining(leavingStopsCreating(wizard), joining, t), [wizard, joining, t]);

  const handleSubStepSelect = useCallback((stepId: string, subStepId: string) => {
    if (stepId === OPTIONS_STEP_ID) setOptionTab(subStepId as PanelTab);
  }, []);

  return { wizard, frame, modules, optionTab, setOptionTab, handleSubStepSelect };
};

export { useProfileWizard };
