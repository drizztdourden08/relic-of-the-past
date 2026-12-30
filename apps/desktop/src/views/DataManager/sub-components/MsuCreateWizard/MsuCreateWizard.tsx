/* @layer renderer-views @kind view */
import { useT } from '@drizztdourden08/brock-react';
import { Wizard } from '@drizztdourden08/tessera/composites';
import { FormFrame } from '@app/compounds/FormFrame';
import { useWizardLayout } from '@app/hooks/useWizardLayout';
import { STEP_IDS } from './MsuCreateWizard.constants';
import type { MsuCreateWizardProps } from './MsuCreateWizard.type';
import { useMsuWizard } from './behavior/useMsuWizard';
import { DetailsStep } from './sub-components/DetailsStep';
import { ReviewStep } from './sub-components/ReviewStep';
import { SourceStep } from './sub-components/SourceStep';

const MsuCreateWizard = (props: MsuCreateWizardProps) => {
  const { refresh, isTaken, onCancel, onCreated } = props;
  const t = useT();
  const layout = useWizardLayout();
  const { wizard, progress } = useMsuWizard({ refresh, isTaken, onCreated });
  const { values, update } = wizard;

  const body = (() => {
    switch (wizard.current.id) {
      case STEP_IDS.source:
        return <SourceStep values={values} update={update} />;
      case STEP_IDS.details:
        return <DetailsStep values={values} update={update} />;
      default:
        return <ReviewStep wizard={wizard} progress={progress} />;
    }
  })();

  return (
    <FormFrame stepId={wizard.current.id}>
      <Wizard wizard={wizard} busy={wizard.busy} title={t('wizards:msu.title')} {...layout} onExit={onCancel}>
        {body}
      </Wizard>
    </FormFrame>
  );
};

export { MsuCreateWizard };
