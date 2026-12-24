/* @layer renderer-components @kind component */
import { Callout, Stack } from '@drizztdourden08/tessera/primitives';
import { Dialog } from '@drizztdourden08/tessera/composites';
import { useT } from '@drizztdourden08/brock-react';
import { warningText } from '../../behavior/warning-text';
import type { SaveAskDialogProps } from './SaveAskDialog.type';

const SaveAskDialog = ({ ask }: SaveAskDialogProps) => {
  const t = useT();
  const { open, warnings, confirm, cancel } = ask;

  return (
    <Dialog
      open={open}
      variant="danger"
      title={t('save-studio-changes:ask.title')}
      message={t('save-studio-changes:ask.message')}
      confirmLabel={t('save-studio-changes:ask.confirm')}
      cancelLabel={t('save-studio:dialog.cancel')}
      onConfirm={confirm}
      onCancel={cancel}
    >
      <Stack gap="xs">
        {warnings.map((warning) => <Callout key={warning.code} tone="danger">{warningText(warning)}</Callout>)}
      </Stack>
    </Dialog>
  );
};

export { SaveAskDialog };
