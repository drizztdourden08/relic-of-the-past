/* @layer renderer-components @kind hook */
import { useCallback, useMemo, useState } from 'react';
import { OPTIONS_STEP_ID, useRollProgress } from '@drizztdourden08/brock-randomizer/renderer';
import { useModuleWizardSteps, useSettings, useT, useText } from '@drizztdourden08/brock-react';
import { useWizard } from '@drizztdourden08/tessera/composites';
import { experimentalFeaturesEnabled } from '@rotp/features';
import type { AppSettings } from '@app/settings.type';
import { errorText } from '@app/storage/localized-error';
import { FIRST_OPTION_TAB } from '@app/views/DataManager/sub-components/profile-manager/randomizer-options/option-tabs.constants';
import type { PanelTab } from '@app/views/DataManager/sub-components/profile-manager/RandomizerOptionsPanel.type';
import type { ProfileWizardValues, UseProfileWizardParams } from '../ProfileCreateWizard.type';
import { createProfileFromValues } from './create-profile-from-values';
import { initialProfileValues } from './initial-profile-values';
import { profileWizardSteps } from './profile-wizard-steps';
import { withStepFacts } from './with-step-facts';

const useProfileWizard = ({ onCreateProfile, onCreated }: UseProfileWizardParams) => {
  const t = useT();
  const { settings } = useSettings<AppSettings>();
  const experimental = experimentalFeaturesEnabled(settings);
  const moduleSteps = useModuleWizardSteps();
  const [optionTab, setOptionTab] = useState<PanelTab>(FIRST_OPTION_TAB);
  const joining = useRollProgress((state) => state.fraction);
  const modules = useMemo(() => moduleSteps.map(withStepFacts(t)), [moduleSteps, t]);
  const [initialValues] = useState(() => initialProfileValues(modules));
  const text = useText();
  const steps = useMemo(() => profileWizardSteps({ joining, modules, t, text }), [joining, modules, t, text]);

  const handleFinish = useCallback(async (values: ProfileWizardValues) => {
    try {
      return await createProfileFromValues(values, { experimental, modules, onCreateProfile });
    } catch (error) {
      return { success: false as const, error: text(errorText(error)) };
    }
  }, [experimental, modules, onCreateProfile, text]);

  const wizard = useWizard({ steps, initialValues, onFinish: handleFinish, onFinished: onCreated });

  const handleSubStepSelect = useCallback((stepId: string, subStepId: string) => {
    if (stepId === OPTIONS_STEP_ID) setOptionTab(subStepId as PanelTab);
  }, []);

  return { wizard, modules, optionTab, setOptionTab, handleSubStepSelect };
};

export { useProfileWizard };
