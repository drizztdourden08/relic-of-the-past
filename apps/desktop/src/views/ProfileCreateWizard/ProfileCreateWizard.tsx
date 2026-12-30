/* @layer renderer-views @kind view */
import { useT } from '@drizztdourden08/brock-react';
import { useCallback, useMemo } from 'react';
import { Wizard } from '@drizztdourden08/tessera/composites';
import { FormFrame } from '@app/compounds/FormFrame';
import { useWizardLayout } from '@app/hooks/useWizardLayout';
import { joinAttempt } from '@app/randomizer/lobby/join-attempt';
import { OptionTabContext } from '@app/randomizer/wizard/option-tab-context';
import type { ProfileCreateWizardProps } from './ProfileCreateWizard.type';
import { useProfileWizard } from './behavior/useProfileWizard';
import { StepBody } from './sub-components/StepBody';

const ProfileCreateWizard = (props: ProfileCreateWizardProps) => {
  const t = useT();
  const layout = useWizardLayout();
  const { readyRoms, languages, msuPacks, onCreateProfile, onCancel, onCreated, copiedRace } = props;
  const { wizard, frame, modules, optionTab, setOptionTab, handleSubStepSelect } = useProfileWizard({
    readyRoms, languages, onCreateProfile, onCreated, copiedRace,
  });

  const tabControl = useMemo(() => ({ tab: optionTab, setTab: setOptionTab }), [optionTab, setOptionTab]);

  const creating = wizard.busy;
  const handleExit = useCallback(() => {
    joinAttempt.cancel();
    if (!creating) onCancel();
  }, [creating, onCancel]);

  return (
    <OptionTabContext.Provider value={tabControl}>
      <FormFrame stepId={wizard.current.id}>
        <Wizard
          wizard={frame}
          title={t('wizards:profile.title')}
          {...layout}
          activeSubStepId={optionTab}
          onSubStepSelect={handleSubStepSelect}
          onExit={handleExit}
        >
          <StepBody wizard={wizard} modules={modules} readyRoms={readyRoms} languages={languages} msuPacks={msuPacks} />
        </Wizard>
      </FormFrame>
    </OptionTabContext.Provider>
  );
};

export { ProfileCreateWizard };
