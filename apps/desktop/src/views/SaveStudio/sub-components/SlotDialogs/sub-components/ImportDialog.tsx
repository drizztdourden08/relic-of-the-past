/* @layer renderer-components @kind component */
import { useMemo, useState } from 'react';
import { Callout, Field, Select, Stack } from '@drizztdourden08/tessera/primitives';
import { Dialog } from '@drizztdourden08/tessera/composites';
import { useT } from '@drizztdourden08/brock-react';
import { useStreamerMode } from '@app/hooks/useStreamerMode';
import type { ImportDialogProps } from '../SlotDialogs.type';

const ImportDialog = ({ source, file, replaced, onImport, onClose }: ImportDialogProps) => {
  const t = useT();
  const streaming = useStreamerMode();
  const { fileName, files } = source;
  const [picked, setPicked] = useState<string | null>(null);
  const chosen = files.find(({ slot }) => String(slot) === picked) ?? files[0] ?? null;

  const options = useMemo(() => files.map(({ slot, name }) => ({
    value: String(slot),
    label: name === null || streaming
      ? t('save-studio:slot.file', { file: slot + 1 })
      : t('save-studio:slot.option', { file: slot + 1, name }),
  })), [files, streaming, t]);

  return (
    <Dialog
      open
      title={t('save-studio:dialog.import.title', { file })}
      message={t('save-studio:dialog.import.message', { name: fileName })}
      confirmLabel={t('save-studio:dialog.import.confirm')}
      cancelLabel={t('save-studio:dialog.cancel')}
      confirmDisabled={chosen === null}
      onConfirm={() => { if (chosen) onImport(chosen.slot); }}
      onCancel={onClose}
    >
      <Stack gap="sm">
        <Field label={t('save-studio:dialog.import.file')}>
          <Select
            value={chosen === null ? '' : String(chosen.slot)}
            options={options}
            disabled={files.length < 2}
            onChange={setPicked}
          />
        </Field>
        {replaced !== null && replaced.status !== 'empty' && (
          <Callout tone="warning">{t('save-studio:dialog.replace', { file })}</Callout>
        )}
      </Stack>
    </Dialog>
  );
};

export { ImportDialog };
