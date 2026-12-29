/* @layer renderer-components @kind component */
import { useState } from 'react';
import { useT } from '@drizztdourden08/brock-react';
import { Button, Text, Textarea } from '@drizztdourden08/tessera/primitives';
import { Dialog } from '@drizztdourden08/tessera/composites';
import { presetFiles, presetOfText } from '@app/option-presets';
import type { AddPresetDialogProps } from './AddPresetDialog.type';

const AddPresetDialog = ({ scope, onAdd, onCancel }: AddPresetDialogProps) => {
  const t = useT();
  const [pasted, setPasted] = useState('');
  const read = presetOfText(pasted);
  const fits = read.ok && read.preset.scope === scope;

  const handleFile = async (): Promise<void> => {
    const text = await presetFiles.pick();
    if (text !== null) setPasted(text);
  };

  return (
    <Dialog
      open
      title={t('views-randomizer:presets.add')}
      message={t('views-randomizer:presets.add.message')}
      confirmLabel={t('views-randomizer:presets.add.confirm')}
      confirmDisabled={!fits}
      onConfirm={() => { if (read.ok) onAdd(read.preset); }}
      onCancel={onCancel}
    >
      <Textarea aria-label={t('views-randomizer:presets.add')} value={pasted} rows={4} resize="none" onChange={(event) => setPasted(event.target.value)} />
      {pasted.trim() !== '' && !read.ok && <Text variant="caption" tone="danger">{t('views-randomizer:presets.add.unreadable')}</Text>}
      {read.ok && !fits && <Text variant="caption" tone="danger">{t('views-randomizer:presets.add.other-part')}</Text>}
      {read.ok && fits && <Text variant="caption">{read.preset.name}</Text>}
      <Button size="sm" variant="secondary" onClick={() => { void handleFile(); }}>{t('views-randomizer:presets.add.open-file')}</Button>
    </Dialog>
  );
};

export { AddPresetDialog };
