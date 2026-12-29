/* @layer renderer-lib @kind logic */
import type { StreamSlices } from '@rotp/stream-views';
import { useDialogStore } from '@app/stores/dialog-store';

const readStreamDialog = (): StreamSlices['dialog'] => {
  const { frame, stale } = useDialogStore.getState();
  return { frame: stale ? null : frame };
};

export { readStreamDialog };
