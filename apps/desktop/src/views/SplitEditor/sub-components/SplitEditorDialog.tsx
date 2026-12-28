/* @layer renderer-components @kind component */
import { useT } from '@drizztdourden08/brock-react';
import { DialogShell } from '@drizztdourden08/tessera/composites';
import { Button, ButtonRow, Stack, Text } from '@drizztdourden08/tessera/primitives';
import { activeListOf, listSetEdits } from '@rotp/run-record';
import { useSplitEditor } from '../behavior/useSplitEditor';
import type { SplitEditorDialogProps } from '../SplitEditor.type';
import { SplitEventPicker } from './SplitEventPicker';
import { SplitListBar } from './SplitListBar';
import { SplitListRows } from './SplitListRows';
import '../SplitEditor.css';

const SplitEditorDialog = ({ open, onClose }: SplitEditorDialogProps) => {
  const t = useT();
  const { draft, edit, editSplits, save } = useSplitEditor(open);

  const handleSave = () => {
    void save().then(onClose);
  };

  const actions = (
    <ButtonRow lead={<Button variant="tertiary" onClick={() => edit(listSetEdits.reset)}>{t('widgets:timer.editor.toDefault')}</Button>}>
      <Button variant="secondary" onClick={onClose}>{t('widgets:timer.editor.cancel')}</Button>
      <Button variant="primary" disabled={draft === null} onClick={handleSave}>{t('widgets:timer.editor.save')}</Button>
    </ButtonRow>
  );

  return (
    <DialogShell open={open} onClose={onClose} title={t('widgets:timer.splits')} size="lg" actions={actions}>
      {draft !== null && (
        <Stack gap="md" align="stretch" className="split-editor">
          <SplitListBar draft={draft} edit={edit} />
          <Text as="p" variant="caption" tone="faint">{t('widgets:timer.editor.note')}</Text>
          <SplitListRows splits={activeListOf(draft).splits} editSplits={editSplits} />
          <SplitEventPicker editSplits={editSplits} />
        </Stack>
      )}
    </DialogShell>
  );
};

export { SplitEditorDialog };
