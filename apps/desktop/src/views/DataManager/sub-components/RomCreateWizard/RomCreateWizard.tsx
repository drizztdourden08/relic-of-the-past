/* @layer renderer-views @kind view */
import { useT } from '@drizztdourden08/brock-react';
import { Wizard } from '@drizztdourden08/tessera/composites';
import { FormFrame } from '@app/compounds/FormFrame';
import { useWizardLayout } from '@app/hooks/useWizardLayout';
import type { RomCreateWizardProps } from './RomCreateWizard.type';
import { useRomWizard } from './behavior/useRomWizard';
import { StepBody } from './sub-components/StepBody';

const RomCreateWizard = (props: RomCreateWizardProps) => {
  const { extraction, onKindChange, onCancel } = props;
  const t = useT();
  const layout = useWizardLayout();
  const { wizard, progress } = useRomWizard(props);

  return (
    <FormFrame stepId={wizard.current.id}>
      <Wizard wizard={wizard} busy={wizard.busy} title={t('wizards:rom.title')} {...layout} onExit={onCancel}>
        <StepBody wizard={wizard} extraction={extraction} progress={progress} onKindChange={onKindChange} />
      </Wizard>
    </FormFrame>
  );
};

export { RomCreateWizard };
