/* @layer renderer-views @kind view */
import { useT } from '@drizztdourden08/brock-react';
import { Wizard } from '@drizztdourden08/tessera/composites';
import { FormFrame } from '@app/compounds/FormFrame';
import { useWizardLayout } from '@app/hooks/useWizardLayout';
import type { CharacterCreateWizardProps } from './CharacterCreateWizard.type';
import { useCharacterWizard } from './behavior/useCharacterWizard';
import { StepBody } from './sub-components/StepBody';

const CharacterCreateWizard = (props: CharacterCreateWizardProps) => {
  const t = useT();
  const layout = useWizardLayout();
  const { onCancel, ...rest } = props;
  const { wizard, imported, importUrl, importFiles } = useCharacterWizard(rest);

  return (
    <FormFrame stepId={wizard.current.id}>
      <Wizard wizard={wizard} busy={wizard.busy} title={t('views-player-sprite-studio:wizard.title')} {...layout} onExit={onCancel}>
        <StepBody wizard={wizard} imported={imported} onUrlImport={importUrl} onFileImport={importFiles} />
      </Wizard>
    </FormFrame>
  );
};

export { CharacterCreateWizard };
