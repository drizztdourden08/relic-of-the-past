/* @layer renderer-components @kind component */
import { useT } from '@drizztdourden08/brock-react';
import { DialogShell } from '@drizztdourden08/tessera/composites';
import { Button, ButtonRow } from '@drizztdourden08/tessera/primitives';
import type { RaceRuleDialogProps } from '../RaceRulesStep.type';
import { AllowEditor } from './AllowEditor';
import { GroupEditor } from './GroupEditor';

const RaceRuleDialog = ({ line, onClose, ...editor }: RaceRuleDialogProps) => {
  const t = useT();
  if (line === null) return null;
  return (
    <DialogShell
      open
      onClose={onClose}
      title={t(`race:line.label.${line}`)}
      size="lg"
      actions={<ButtonRow align="end"><Button variant="primary" onClick={onClose}>{t('race:done')}</Button></ButtonRow>}
    >
      {line === 'rules' ? <AllowEditor {...editor} /> : <GroupEditor {...editor} group={line} />}
    </DialogShell>
  );
};

export { RaceRuleDialog };
