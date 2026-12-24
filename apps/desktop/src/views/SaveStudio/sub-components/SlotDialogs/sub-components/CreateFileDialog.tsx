/* @layer renderer-components @kind component */
import { useState } from 'react';
import { Field, TextInput } from '@drizztdourden08/tessera/primitives';
import { Dialog } from '@drizztdourden08/tessera/composites';
import { useT } from '@drizztdourden08/brock-react';
import { NAME_LENGTH, encodePlayerName } from '@rotp/game-core';
import type { CreateFileDialogProps } from '../SlotDialogs.type';

const CreateFileDialog = ({ file, onCreate, onClose }: CreateFileDialogProps) => {
  const t = useT();
  const [name, setName] = useState('');
  const valid = encodePlayerName(name) !== null;
  const showError = name !== '' && !valid;

  return (
    <Dialog
      open
      title={t('save-studio:dialog.create.title', { file })}
      message={t('save-studio:dialog.create.message')}
      confirmLabel={t('save-studio:dialog.create.confirm')}
      cancelLabel={t('save-studio:dialog.cancel')}
      confirmDisabled={!valid}
      onConfirm={() => onCreate(name)}
      onCancel={onClose}
    >
      <Field
        label={t('save-studio:file.name')}
        hint={t('save-studio:name.hint', { count: NAME_LENGTH })}
        error={showError ? t('save-studio:name.invalid') : undefined}
      >
        <TextInput
          type="text"
          value={name}
          maxLength={NAME_LENGTH}
          aria-label={t('save-studio:file.name')}
          invalid={showError}
          autoFocus
          onChange={(event) => setName(event.target.value)}
          onKeyDown={(event) => { if (event.key === 'Enter' && valid) onCreate(name); }}
        />
      </Field>
    </Dialog>
  );
};

export { CreateFileDialog };
