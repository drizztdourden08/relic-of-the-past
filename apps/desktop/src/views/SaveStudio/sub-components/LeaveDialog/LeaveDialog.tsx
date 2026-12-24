/* @layer renderer-components @kind component */
import { Button, Text, useTesseraStrings } from '@drizztdourden08/tessera/primitives';
import { DialogShell } from '@drizztdourden08/tessera/composites';
import { useT } from '@drizztdourden08/brock-react';
import type { LeaveDialogProps } from './LeaveDialog.type';

const LeaveDialog = ({ guard }: LeaveDialogProps) => {
  const t = useT();
  const { common } = useTesseraStrings();
  const { pending, saving, stay, discard, save } = guard;

  return (
    <DialogShell
      open={pending !== null}
      onClose={stay}
      dismissable={!saving}
      title={t('save-studio-changes:leave.title')}
      actions={(
        <>
          <Button variant="tertiary" disabled={saving} onClick={stay}>{common.keepEditing}</Button>
          <Button variant="secondary" disabled={saving} onClick={discard}>{common.discard}</Button>
          {save && <Button variant="primary" loading={saving} onClick={save}>{t('save-studio-changes:actions.save')}</Button>}
        </>
      )}
    >
      <Text tone="muted">{t('save-studio-changes:leave.message')}</Text>
    </DialogShell>
  );
};

export { LeaveDialog };
