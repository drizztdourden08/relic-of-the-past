/* @layer renderer-views @kind view */
import { useT } from '@drizztdourden08/brock-react';
import { Wizard } from '@drizztdourden08/tessera/composites';
import { FormFrame } from '@app/compounds/FormFrame';
import { useWizardLayout } from '@app/hooks/useWizardLayout';
import type { LanguageCreateWizardProps } from './LanguageCreateWizard.type';
import { useLanguageWizard } from './behavior/useLanguageWizard';
import { StepBody } from './sub-components/StepBody';

const LanguageCreateWizard = (props: LanguageCreateWizardProps) => {
  const t = useT();
  const layout = useWizardLayout();
  const { sets, baseSets, refresh, onCancel, onCreated } = props;
  const { wizard, progress, patched } = useLanguageWizard({ sets, refresh, onCreated });

  return (
    <FormFrame stepId={wizard.current.id}>
      <Wizard wizard={wizard} busy={patched.busy} title={t('wizards:language.title')} {...layout} onExit={onCancel}>
        <StepBody wizard={wizard} sets={sets} baseSets={baseSets} progress={progress} patched={patched} />
      </Wizard>
    </FormFrame>
  );
};

export { LanguageCreateWizard };
