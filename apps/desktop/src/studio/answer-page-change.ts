/* @layer renderer-components @kind logic */
import { useDialogStore } from '@drizztdourden08/brock-react';

const answerPageChange = async (mayLeave: () => Promise<boolean>): Promise<void> => {
  const { dialog } = useDialogStore.getState();
  if (!dialog) return;
  useDialogStore.setState({ dialog: null });
  if (await mayLeave()) dialog.onConfirm();
  else dialog.onCancel?.();
};

export { answerPageChange };
