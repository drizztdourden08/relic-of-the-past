/* @layer renderer-components @kind component */
import { useT, useText } from '@drizztdourden08/brock-react';
import { Callout, Stack } from '@drizztdourden08/tessera/primitives';
import { Dialog } from '@drizztdourden08/tessera/composites';
import type { NamesPackDialogProps } from './NamesPackDialog.type';
import { ReplacePackQuestion } from './pack-work';

const NamesPackDialog = (props: NamesPackDialogProps) => {
  const { open, text, blocked, reason, question, onConfirm, onClose, children } = props;
  const t = useT();
  const textOf = useText();

  return (
    <>
      <Dialog open={open} title={textOf(text.title)} message={textOf(text.message)}
        confirmLabel={textOf(text.confirm)} cancelLabel={t('data-manager:package-names.close')}
        confirmDisabled={blocked} onConfirm={() => { void onConfirm(); }} onCancel={onClose}>
        <Stack gap="md">
          {children}
          {reason && <Callout tone="info">{textOf(reason)}</Callout>}
        </Stack>
      </Dialog>
      <ReplacePackQuestion question={question} />
    </>
  );
};

export { NamesPackDialog };
