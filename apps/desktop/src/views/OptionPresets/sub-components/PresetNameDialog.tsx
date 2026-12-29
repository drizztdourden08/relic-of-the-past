/* @layer renderer-components @kind component */
import { useState } from 'react';
import { useT } from '@drizztdourden08/brock-react';
import { Field, TextInput } from '@drizztdourden08/tessera/primitives';
import { Dialog } from '@drizztdourden08/tessera/composites';
import { MAX_PRESET_NAME } from '@app/option-presets';
import type { PresetNameDialogProps } from './PresetNameDialog.type';

const PresetNameDialog = ({ title, message, start, onName, onCancel }: PresetNameDialogProps) => {
  const t = useT();
  const [name, setName] = useState(start);
  const kept = name.trim();
  return (
    <Dialog
      open
      title={title}
      message={message}
      confirmLabel={t('views-randomizer:presets.save.confirm')}
      confirmDisabled={kept === ''}
      onConfirm={() => onName(kept)}
      onCancel={onCancel}
    >
      <Field label={t('views-randomizer:presets.name')}>
        <TextInput value={name} maxLength={MAX_PRESET_NAME} autoFocus onChange={(event) => setName(event.target.value)} />
      </Field>
    </Dialog>
  );
};

export { PresetNameDialog };
